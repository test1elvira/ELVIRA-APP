// Real-time Data Hook
// Hook for managing real-time data with automatic synchronization, filtering, and sorting

import { useState, useEffect, useCallback, useMemo, useContext } from "react";
import { supabase } from "../lib/supabaseClient";
import { RealtimeContext } from "../contexts/RealtimeContext";
import {
  RealtimeDataOptions,
  RealtimeDataResult,
  RealtimeEvent,
} from "../types/realtime";
import { Database, Tables } from "../types/database";
import {
  getTablePriority,
  supportsOptimisticUpdates,
} from "../config/realtime.config";
import { RealtimeError } from "../types/realtime";

/**
 * Hook to use realtime context (moved here to fix Fast Refresh issue)
 */
export const useRealtimeContext = () => {
  const context = useContext(RealtimeContext);
  if (!context) {
    throw new Error(
      "useRealtimeContext must be used within a RealtimeProvider"
    );
  }
  return context;
};

/**
 * Hook for managing real-time data with automatic synchronization
 *
 * Features:
 * - Initial data fetching from Supabase using existing patterns
 * - Real-time updates via our RealtimeContext
 * - Optimistic updates integration
 * - Multi-tenant filtering using hotel context
 * - Type-safe operations with our Database types
 */
export function useRealtimeData<T extends keyof Database["public"]["Tables"]>(
  options: RealtimeDataOptions<Tables<T>>
): RealtimeDataResult<Tables<T>> {
  // State management using existing patterns
  const [data, setData] = useState<Tables<T>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<RealtimeError | null>(null);
  const [metrics, setMetrics] = useState({
    totalRecords: 0,
    lastUpdate: undefined as string | undefined,
    eventsReceived: 0,
  });

  // Use our realtime context
  const realtimeContext = useRealtimeContext();
  const { state: realtimeState, subscribe } = realtimeContext;

  /**
   * Fetch initial data using our supabaseClient patterns
   */
  const fetchData = useCallback(async () => {
    if (!options.initialFetch) return;

    setLoading(true);
    setError(null);
    options.onLoadingChange?.(true);

    try {
      // Build query using existing database patterns
      let query = supabase.from(options.table).select("*");

      // Apply multi-tenant filtering if hotel context is available
      if (options.hotelId) {
        query = query.eq("hotel_id", options.hotelId);
      } else if (realtimeState.context?.hotel_id) {
        query = query.eq("hotel_id", realtimeState.context.hotel_id);
      }

      // Apply sorting if specified
      if (options.orderBy) {
        query = query.order(options.orderBy.column as string, {
          ascending: options.orderBy.ascending ?? true,
        });
      }

      // Apply pagination
      if (options.limit) {
        query = query.limit(options.limit);
      }

      if (options.offset) {
        const end = options.offset + (options.limit || 10) - 1;
        query = query.range(options.offset, end);
      }

      const { data: fetchedData, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      let processedData = (fetchedData as Tables<T>[]) || [];

      // Apply client-side filtering if specified
      if (options.filter) {
        processedData = processedData.filter(options.filter);
      }

      setData(processedData);
      setMetrics((prev) => ({
        ...prev,
        totalRecords: processedData.length,
        lastUpdate: new Date().toISOString(),
      }));
    } catch (err) {
      const errorObj = {
        id: `error_${Date.now()}`,
        type: "connection" as const,
        message: err instanceof Error ? err.message : "Failed to fetch data",
        table: options.table as string,
        timestamp: new Date().toISOString(),
        recovered: false,
        retryable: true,
      };
      setError(errorObj);
      options.onError?.(errorObj);
    } finally {
      setLoading(false);
      options.onLoadingChange?.(false);
    }
  }, [options, realtimeState.context?.hotel_id]);

  /**
   * Handle real-time events using our event system
   */
  const handleRealtimeEvent = useCallback(
    (event: CustomEvent<RealtimeEvent<Tables<T>>>) => {
      const realtimeEvent = event.detail;

      setData((currentData) => {
        let newData = [...currentData];

        switch (realtimeEvent.eventType) {
          case "INSERT":
            if (realtimeEvent.new) {
              const newItem = realtimeEvent.new as Tables<T>;
              // Check if item should be included based on filter
              if (!options.filter || options.filter(newItem)) {
                // Avoid duplicates
                if (!newData.find((item) => item.id === newItem.id)) {
                  newData.push(newItem);
                }
              }
            }
            break;

          case "UPDATE":
            if (realtimeEvent.new) {
              const updatedItem = realtimeEvent.new as Tables<T>;
              const index = newData.findIndex(
                (item) => item.id === updatedItem.id
              );

              if (index >= 0) {
                // Check if updated item should still be included
                if (!options.filter || options.filter(updatedItem)) {
                  newData[index] = updatedItem;
                } else {
                  // Remove item if it no longer matches filter
                  newData.splice(index, 1);
                }
              } else {
                // Add item if it now matches filter and wasn't present before
                if (!options.filter || options.filter(updatedItem)) {
                  newData.push(updatedItem);
                }
              }
            }
            break;

          case "DELETE":
            if (realtimeEvent.old) {
              const deletedItem = realtimeEvent.old as Tables<T>;
              newData = newData.filter((item) => item.id !== deletedItem.id);
            }
            break;
        }

        // Apply sorting if specified
        if (options.orderBy) {
          newData.sort((a, b) => {
            const aVal = a[options.orderBy!.column];
            const bVal = b[options.orderBy!.column];

            if (aVal < bVal)
              return options.orderBy!.ascending !== false ? -1 : 1;
            if (aVal > bVal)
              return options.orderBy!.ascending !== false ? 1 : -1;
            return 0;
          });
        }

        return newData;
      });

      // Update metrics
      setMetrics((prev) => ({
        ...prev,
        eventsReceived: prev.eventsReceived + 1,
        lastUpdate: new Date().toISOString(),
      }));
    },
    [options]
  );

  /**
   * Get optimistic updates for this table
   */
  const optimisticUpdates = useMemo(() => {
    const tableUpdates =
      realtimeState.optimisticUpdates.get(options.table as string) || [];
    return tableUpdates.filter((update) => update.status === "pending");
  }, [realtimeState.optimisticUpdates, options.table]);

  /**
   * Apply optimistic updates to the data
   */
  const dataWithOptimisticUpdates = useMemo(() => {
    let result = [...data];

    optimisticUpdates.forEach((update) => {
      switch (update.action) {
        case "create":
          // Add optimistic item if not already present
          if (!result.find((item) => item.id === update.data.id)) {
            result.push(update.data as Tables<T>);
          }
          break;

        case "update": {
          const updateIndex = result.findIndex(
            (item) => item.id === update.data.id
          );
          if (updateIndex >= 0) {
            result[updateIndex] = {
              ...result[updateIndex],
              ...update.data,
            } as Tables<T>;
          }
          break;
        }

        case "delete":
          result = result.filter((item) => item.id !== update.data.id);
          break;
      }
    });

    return result;
  }, [data, optimisticUpdates]);

  /**
   * Retry function for failed operations
   */
  const retry = useCallback(() => {
    setError(null);
    fetchData();
  }, [fetchData]);

  // Set up real-time subscription
  useEffect(() => {
    if (!options.realtime) return;

    // Subscribe to table changes using our context
    const priority = getTablePriority(options.table as string);
    subscribe({
      table: options.table,
      filter: options.hotelId ? `hotel_id=eq.${options.hotelId}` : undefined,
      priority: priority.toLowerCase() as "critical" | "moderate" | "low",
      optimisticUpdates: supportsOptimisticUpdates(options.table as string),
      errorHandling: "retry",
    });

    // Listen for real-time events
    const eventListener = (event: CustomEvent<RealtimeEvent<Tables<T>>>) => {
      handleRealtimeEvent(event);
    };

    const eventName = `realtime:${options.table}` as keyof WindowEventMap;
    window.addEventListener(eventName, eventListener as EventListener);

    return () => {
      window.removeEventListener(eventName, eventListener as EventListener);
    };
  }, [
    options.table,
    options.realtime,
    options.hotelId,
    subscribe,
    handleRealtimeEvent,
  ]);

  // Initial data fetch
  useEffect(() => {
    if (options.initialFetch !== false) {
      fetchData();
    }
  }, [fetchData, options.initialFetch]);

  // Get connection status
  const connected = realtimeState.isConnected;
  const subscription = realtimeState.subscriptions.get(options.table as string);
  const subscriptionStatus = subscription?.status || "disconnected";

  return {
    // Data state
    data: dataWithOptimisticUpdates,
    loading,
    error,

    // Connection status
    connected,
    subscriptionStatus,

    // Optimistic updates
    optimisticUpdates: optimisticUpdates as RealtimeDataResult<
      Tables<T>
    >["optimisticUpdates"],
    hasPendingUpdates: optimisticUpdates.length > 0,

    // Actions
    refetch: fetchData,
    retry,

    // Metrics
    metrics,
  };
}
