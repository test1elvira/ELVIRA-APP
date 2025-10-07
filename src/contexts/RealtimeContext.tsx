// Real-time Context Provider
// Global context for managing real-time subscriptions and optimistic updates across the application

import React, {
  createContext,
  useReducer,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { supabase } from "../lib/supabaseClient";
import {
  RealtimeState,
  RealtimeSubscription,
  OptimisticUpdate,
  RealtimeError,
  RealtimeEvent,
  SubscriptionConfig,
} from "../types/realtime";
import { HotelContext } from "../types/database";
import {
  REALTIME_CONFIG,
  generateRLSFilter,
  requiresHotelContext,
} from "../config/realtime.config";

/**
 * Context interface for realtime operations
 */
interface RealtimeContextType {
  // State
  state: RealtimeState;

  // Subscription management
  subscribe: (config: SubscriptionConfig) => Promise<void>;
  unsubscribe: (table: string) => void;
  unsubscribeAll: () => void;

  // Optimistic updates
  addOptimisticUpdate: <T>(update: OptimisticUpdate<T>) => void;
  confirmOptimisticUpdate: (id: string) => void;
  rejectOptimisticUpdate: (id: string, error?: string) => void;

  // Context management
  setHotelContext: (context: HotelContext | null) => void;

  // Utils
  retry: (table?: string) => void;
  clearErrors: () => void;
  getMetrics: () => RealtimeState["metrics"];
}

/**
 * Reducer actions for state management
 */
type RealtimeAction =
  | {
      type: "SET_CONNECTION_STATUS";
      payload: {
        connected: boolean;
        quality?: RealtimeState["connectionQuality"];
      };
    }
  | { type: "ADD_SUBSCRIPTION"; payload: RealtimeSubscription }
  | {
      type: "UPDATE_SUBSCRIPTION";
      payload: { table: string; updates: Partial<RealtimeSubscription> };
    }
  | { type: "REMOVE_SUBSCRIPTION"; payload: { table: string } }
  | { type: "ADD_OPTIMISTIC_UPDATE"; payload: OptimisticUpdate }
  | {
      type: "UPDATE_OPTIMISTIC_UPDATE";
      payload: { id: string; updates: Partial<OptimisticUpdate> };
    }
  | { type: "REMOVE_OPTIMISTIC_UPDATE"; payload: { id: string } }
  | { type: "ADD_ERROR"; payload: RealtimeError }
  | { type: "CLEAR_ERRORS"; payload?: { table?: string } }
  | { type: "SET_CONTEXT"; payload: { context: HotelContext | null } }
  | { type: "UPDATE_METRICS"; payload: Partial<RealtimeState["metrics"]> };

/**
 * Initial state following our config patterns
 */
const initialState: RealtimeState = {
  isConnected: false,
  connectionQuality: "offline",
  subscriptions: new Map(),
  optimisticUpdates: new Map(),
  errors: [],
  metrics: {
    totalEvents: 0,
    eventsPerSecond: 0,
    averageLatency: 0,
  },
  context: undefined,
};

/**
 * State reducer using clean patterns from existing codebase
 */
function realtimeReducer(
  state: RealtimeState,
  action: RealtimeAction
): RealtimeState {
  switch (action.type) {
    case "SET_CONNECTION_STATUS":
      return {
        ...state,
        isConnected: action.payload.connected,
        connectionQuality: action.payload.quality || state.connectionQuality,
      };

    case "ADD_SUBSCRIPTION": {
      const newSubscriptions = new Map(state.subscriptions);
      newSubscriptions.set(action.payload.table, action.payload);
      return { ...state, subscriptions: newSubscriptions };
    }

    case "UPDATE_SUBSCRIPTION": {
      const updatedSubscriptions = new Map(state.subscriptions);
      const existing = updatedSubscriptions.get(action.payload.table);
      if (existing) {
        updatedSubscriptions.set(action.payload.table, {
          ...existing,
          ...action.payload.updates,
        });
      }
      return { ...state, subscriptions: updatedSubscriptions };
    }

    case "REMOVE_SUBSCRIPTION": {
      const filteredSubscriptions = new Map(state.subscriptions);
      filteredSubscriptions.delete(action.payload.table);
      return { ...state, subscriptions: filteredSubscriptions };
    }

    case "ADD_OPTIMISTIC_UPDATE": {
      const tableUpdates =
        state.optimisticUpdates.get(action.payload.table) || [];
      const newOptimisticUpdates = new Map(state.optimisticUpdates);
      newOptimisticUpdates.set(action.payload.table, [
        ...tableUpdates,
        action.payload,
      ]);
      return { ...state, optimisticUpdates: newOptimisticUpdates };
    }

    case "UPDATE_OPTIMISTIC_UPDATE": {
      const updatedOptimisticUpdates = new Map(state.optimisticUpdates);
      for (const [table, updates] of updatedOptimisticUpdates) {
        const updatedList = updates.map((update) =>
          update.id === action.payload.id
            ? { ...update, ...action.payload.updates }
            : update
        );
        updatedOptimisticUpdates.set(table, updatedList);
      }
      return { ...state, optimisticUpdates: updatedOptimisticUpdates };
    }

    case "REMOVE_OPTIMISTIC_UPDATE": {
      const cleanedOptimisticUpdates = new Map(state.optimisticUpdates);
      for (const [table, updates] of cleanedOptimisticUpdates) {
        const filteredList = updates.filter(
          (update) => update.id !== action.payload.id
        );
        cleanedOptimisticUpdates.set(table, filteredList);
      }
      return { ...state, optimisticUpdates: cleanedOptimisticUpdates };
    }

    case "ADD_ERROR":
      return {
        ...state,
        errors: [action.payload, ...state.errors].slice(0, 50), // Keep last 50 errors
      };

    case "CLEAR_ERRORS": {
      const filteredErrors = action.payload?.table
        ? state.errors.filter((error) => error.table !== action.payload?.table)
        : [];
      return { ...state, errors: filteredErrors };
    }

    case "SET_CONTEXT":
      return { ...state, context: action.payload.context || undefined };

    case "UPDATE_METRICS":
      return {
        ...state,
        metrics: { ...state.metrics, ...action.payload },
      };

    default:
      return state;
  }
}

/**
 * Context instance
 */
const RealtimeContext = createContext<RealtimeContextType | null>(null);

/**
 * Provider component using patterns from existing contexts
 */
export const RealtimeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(realtimeReducer, initialState);
  const metricsInterval = useRef<NodeJS.Timeout | null>(null);
  const eventCounts = useRef<number[]>([]);

  /**
   * Subscribe to table changes with multi-tenant filtering
   * Leverages our existing supabaseClient and config
   */
  const subscribe = useCallback(
    async (config: SubscriptionConfig) => {
      try {
        // Check if already subscribed
        if (state.subscriptions.has(config.table as string)) {
          console.log(`Already subscribed to ${config.table}`);
          return;
        }

        // Generate RLS filter using our config helper
        let filter: string | undefined;
        if (state.context && requiresHotelContext(config.table as string)) {
          filter = generateRLSFilter(config.table as string, {
            hotel_id: state.context.hotel_id,
            user_id: state.context.user_id,
            user_role: state.context.user_role,
          });
        }

        // Create subscription using our supabaseClient
        const subscription: RealtimeSubscription = {
          id: `${config.table}_${Date.now()}`,
          table: config.table as string,
          channel: supabase.channel(`realtime:${config.table}`, {
            config: {
              broadcast: { self: true },
              presence: { key: state.context?.user_id || "anonymous" },
            },
          }),
          status: "connecting",
          filter,
          errorCount: 0,
          createdAt: new Date().toISOString(),
        };

        // Set up event handlers
        subscription.channel.on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: config.table as string,
            filter: filter,
          },
          (payload) => {
            const event: RealtimeEvent = {
              eventType: payload.eventType as "INSERT" | "UPDATE" | "DELETE",
              new: payload.new,
              old: payload.old,
              table: config.table as string,
              timestamp: new Date().toISOString(),
              schema: "public",
            };

            // Update metrics
            eventCounts.current.push(Date.now());
            dispatch({
              type: "UPDATE_METRICS",
              payload: {
                totalEvents: state.metrics.totalEvents + 1,
                lastEventTime: event.timestamp,
              },
            });

            // Emit custom event for hooks to listen
            window.dispatchEvent(
              new CustomEvent(`realtime:${config.table}`, {
                detail: event,
              })
            );
          }
        );

        // Subscribe and handle status
        subscription.channel.subscribe((status) => {
          const statusMap = {
            SUBSCRIBED: "connected" as const,
            TIMED_OUT: "error" as const,
            CLOSED: "disconnected" as const,
            CHANNEL_ERROR: "error" as const,
          };

          dispatch({
            type: "UPDATE_SUBSCRIPTION",
            payload: {
              table: config.table as string,
              updates: { status: statusMap[status] || "error" },
            },
          });

          if (status === "SUBSCRIBED") {
            console.log(`✅ Subscribed to ${config.table}`);
            dispatch({
              type: "SET_CONNECTION_STATUS",
              payload: { connected: true },
            });
          } else if (status === "CHANNEL_ERROR") {
            const error: RealtimeError = {
              id: `error_${Date.now()}`,
              type: "subscription",
              message: `Failed to subscribe to ${config.table}`,
              table: config.table as string,
              timestamp: new Date().toISOString(),
              recovered: false,
              retryable: true,
            };
            dispatch({ type: "ADD_ERROR", payload: error });
          }
        });

        dispatch({ type: "ADD_SUBSCRIPTION", payload: subscription });
      } catch (error) {
        const realtimeError: RealtimeError = {
          id: `error_${Date.now()}`,
          type: "subscription",
          message:
            error instanceof Error
              ? error.message
              : "Unknown subscription error",
          table: config.table as string,
          timestamp: new Date().toISOString(),
          recovered: false,
          retryable: true,
        };
        dispatch({ type: "ADD_ERROR", payload: realtimeError });
      }
    },
    [state.subscriptions, state.context, state.metrics.totalEvents]
  );

  /**
   * Unsubscribe from table changes
   */
  const unsubscribe = useCallback(
    (table: string) => {
      const subscription = state.subscriptions.get(table);
      if (subscription) {
        subscription.channel.unsubscribe();
        dispatch({ type: "REMOVE_SUBSCRIPTION", payload: { table } });
      }
    },
    [state.subscriptions]
  );

  /**
   * Unsubscribe from all tables
   */
  const unsubscribeAll = useCallback(() => {
    state.subscriptions.forEach((subscription) => {
      subscription.channel.unsubscribe();
    });
    dispatch({ type: "REMOVE_SUBSCRIPTION", payload: { table: "" } });
    supabase.removeAllChannels();
  }, [state.subscriptions]);

  /**
   * Add optimistic update using existing patterns
   */
  const addOptimisticUpdate = useCallback(<T,>(update: OptimisticUpdate<T>) => {
    dispatch({
      type: "ADD_OPTIMISTIC_UPDATE",
      payload: update as OptimisticUpdate,
    });

    // Auto-timeout after configured duration
    setTimeout(() => {
      dispatch({
        type: "UPDATE_OPTIMISTIC_UPDATE",
        payload: {
          id: update.id,
          updates: { status: "failed", error: "Timeout" },
        },
      });
    }, REALTIME_CONFIG.OPTIMISTIC_UPDATE.TIMEOUT_MS);
  }, []);

  /**
   * Confirm optimistic update
   */
  const confirmOptimisticUpdate = useCallback((id: string) => {
    dispatch({ type: "REMOVE_OPTIMISTIC_UPDATE", payload: { id } });
  }, []);

  /**
   * Reject optimistic update
   */
  const rejectOptimisticUpdate = useCallback((id: string, error?: string) => {
    dispatch({
      type: "UPDATE_OPTIMISTIC_UPDATE",
      payload: {
        id,
        updates: { status: "failed", error },
      },
    });
  }, []);

  /**
   * Set hotel context for multi-tenant filtering
   */
  const setHotelContext = useCallback((context: HotelContext | null) => {
    dispatch({ type: "SET_CONTEXT", payload: { context } });
  }, []);

  /**
   * Retry failed operations
   */
  const retry = useCallback((table?: string) => {
    // Implementation for retrying failed subscriptions or updates
    console.log(`Retrying operations${table ? ` for ${table}` : ""}`);
  }, []);

  /**
   * Clear errors
   */
  const clearErrors = useCallback(() => {
    dispatch({ type: "CLEAR_ERRORS" });
  }, []);

  /**
   * Get current metrics
   */
  const getMetrics = useCallback(() => state.metrics, [state.metrics]);

  // Initialize metrics tracking
  useEffect(() => {
    metricsInterval.current = setInterval(() => {
      const now = Date.now();
      const recentEvents = eventCounts.current.filter(
        (time) => now - time < 1000
      );
      eventCounts.current = recentEvents;

      dispatch({
        type: "UPDATE_METRICS",
        payload: {
          eventsPerSecond: recentEvents.length,
        },
      });
    }, 1000);

    return () => {
      if (metricsInterval.current) {
        clearInterval(metricsInterval.current);
      }
    };
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      unsubscribeAll();
    };
  }, [unsubscribeAll]);

  const contextValue: RealtimeContextType = {
    state,
    subscribe,
    unsubscribe,
    unsubscribeAll,
    addOptimisticUpdate,
    confirmOptimisticUpdate,
    rejectOptimisticUpdate,
    setHotelContext,
    retry,
    clearErrors,
    getMetrics,
  };

  return (
    <RealtimeContext.Provider value={contextValue}>
      {children}
    </RealtimeContext.Provider>
  );
};

/**
 * Export context for use in hooks
 */
export { RealtimeContext };
