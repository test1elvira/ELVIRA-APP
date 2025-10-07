// Optimistic Updates Hook
// Hook for performing optimistic updates with automatic rollback on failure

import { useCallback, useMemo } from "react";
import { useRealtimeContext } from "./useRealtimeData";
import { OptimisticUpdate, RealtimeError } from "../types/realtime";
import {
  createOptimisticUpdate,
  enrichOptimisticData,
  handleOptimisticOperation,
  simulateDatabaseOperation,
  getPendingOperations,
} from "../utils/realtimeUtils";

/**
 * Simplified options for optimistic updates
 */
interface UseOptimisticUpdateOptions {
  table: string;
  hotelId?: string;
  timeout?: number;
  maxRetries?: number;
  onSuccess?: (data: unknown) => void;
  onError?: (error: RealtimeError) => void;
}

/**
 * Simplified result interface
 */
interface UseOptimisticUpdateResult {
  // CRUD operations
  create: (data: Record<string, unknown>) => Promise<unknown>;
  update: (id: string, data: Record<string, unknown>) => Promise<unknown>;
  remove: (id: string) => Promise<void>;

  // State
  isPending: boolean;
  pendingOperations: OptimisticUpdate[];

  // Utils
  rollback: (updateId: string) => void;
  rollbackAll: () => void;
}

/**
 * Simplified hook for performing optimistic updates
 * Works with existing service patterns and avoids complex TypeScript issues
 */
export function useOptimisticUpdate(
  options: UseOptimisticUpdateOptions
): UseOptimisticUpdateResult {
  // Use our realtime context
  const {
    state: realtimeState,
    addOptimisticUpdate,
    confirmOptimisticUpdate,
    rejectOptimisticUpdate,
  } = useRealtimeContext();

  /**
   * Create a new record with optimistic updates
   */
  const create = useCallback(
    async (data: Record<string, unknown>): Promise<unknown> => {
      // Create optimistic data with shared utility
      const optimisticData = enrichOptimisticData(data, "create", {
        hotelId: options.hotelId,
      });

      // Create optimistic update record with shared utility
      const update = createOptimisticUpdate(
        "create",
        options.table,
        optimisticData
      );

      // Add to optimistic updates queue
      addOptimisticUpdate(update);

      // Handle operation with shared error handling
      return handleOptimisticOperation(
        async () => {
          await simulateDatabaseOperation("create");
          return optimisticData;
        },
        {
          optimisticId: update.id,
          confirmUpdate: confirmOptimisticUpdate,
          rejectUpdate: rejectOptimisticUpdate,
          onSuccess: options.onSuccess,
          onError: options.onError,
          table: options.table,
          operationType: "create",
        }
      );
    },
    [
      options.hotelId,
      options.table,
      options.onSuccess,
      options.onError,
      addOptimisticUpdate,
      confirmOptimisticUpdate,
      rejectOptimisticUpdate,
    ]
  );

  /**
   * Update an existing record with optimistic updates
   */
  const update = useCallback(
    async (id: string, data: Record<string, unknown>): Promise<unknown> => {
      // Create optimistic data with shared utility
      const optimisticData = enrichOptimisticData(data, "update", { id });

      // Create optimistic update record with shared utility
      const optimisticUpdate = createOptimisticUpdate(
        "update",
        options.table,
        optimisticData
      );

      // Add to optimistic updates queue
      addOptimisticUpdate(optimisticUpdate);

      // Handle operation with shared error handling
      return handleOptimisticOperation(
        async () => {
          await simulateDatabaseOperation("update");
          return optimisticData;
        },
        {
          optimisticId: optimisticUpdate.id,
          confirmUpdate: confirmOptimisticUpdate,
          rejectUpdate: rejectOptimisticUpdate,
          onSuccess: options.onSuccess,
          onError: options.onError,
          table: options.table,
          operationType: "update",
        }
      );
    },
    [
      options.table,
      options.onSuccess,
      options.onError,
      addOptimisticUpdate,
      confirmOptimisticUpdate,
      rejectOptimisticUpdate,
    ]
  );

  /**
   * Delete a record with optimistic updates
   */
  const remove = useCallback(
    async (id: string): Promise<void> => {
      // Create optimistic update record with shared utility
      const optimisticUpdate = createOptimisticUpdate("delete", options.table, {
        id,
      });

      // Add to optimistic updates queue
      addOptimisticUpdate(optimisticUpdate);

      // Handle operation with shared error handling
      await handleOptimisticOperation(
        async () => {
          await simulateDatabaseOperation("delete");
          return undefined; // Delete operations don't return data
        },
        {
          optimisticId: optimisticUpdate.id,
          confirmUpdate: confirmOptimisticUpdate,
          rejectUpdate: rejectOptimisticUpdate,
          onSuccess: () => options.onSuccess?.({ id }),
          onError: options.onError,
          table: options.table,
          operationType: "delete",
        }
      );
    },
    [
      options,
      addOptimisticUpdate,
      confirmOptimisticUpdate,
      rejectOptimisticUpdate,
    ]
  );

  /**
   * Get pending operations for this table (using shared utility)
   */
  const pendingOperations = useMemo(() => {
    return getPendingOperations(realtimeState.optimisticUpdates, options.table);
  }, [realtimeState.optimisticUpdates, options.table]);

  /**
   * Check if any operations are pending
   */
  const isPending = useMemo(() => {
    return pendingOperations.length > 0;
  }, [pendingOperations]);

  /**
   * Rollback a specific optimistic update
   */
  const rollback = useCallback(
    (updateId: string) => {
      rejectOptimisticUpdate(updateId, "Manually rolled back");
    },
    [rejectOptimisticUpdate]
  );

  /**
   * Rollback all pending optimistic updates for this table
   */
  const rollbackAll = useCallback(() => {
    pendingOperations.forEach((update) => {
      rejectOptimisticUpdate(update.id, "Batch rollback");
    });
  }, [pendingOperations, rejectOptimisticUpdate]);

  return {
    // CRUD operations with optimistic updates
    create,
    update,
    remove,

    // State
    isPending,
    pendingOperations,

    // Utils
    rollback,
    rollbackAll,
  };
}
