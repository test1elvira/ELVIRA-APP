// Real-time utilities
// Shared utilities for real-time operations, error handling, and optimistic updates

import { RealtimeError, OptimisticUpdate } from "../types/realtime";

/**
 * Generate a unique ID for optimistic updates
 * Avoids external dependencies and provides readable IDs for debugging
 */
export function generateOptimisticId(prefix = "opt"): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 9);
  return `${prefix}_${timestamp}_${random}`;
}

/**
 * Create a standardized RealtimeError with proper typing and defaults
 */
export function createRealtimeError(
  type: RealtimeError["type"],
  message: string,
  table?: string,
  additional?: Partial<RealtimeError>
): RealtimeError {
  return {
    id: generateOptimisticId("error"),
    type,
    message,
    table,
    timestamp: new Date().toISOString(),
    recovered: false,
    retryable: true,
    ...additional,
  };
}

/**
 * Create an OptimisticUpdate record with consistent structure
 */
export function createOptimisticUpdate(
  action: OptimisticUpdate["action"],
  table: string,
  data: Record<string, unknown>,
  additional?: Partial<OptimisticUpdate>
): OptimisticUpdate {
  return {
    id: generateOptimisticId(),
    table,
    action,
    data,
    timestamp: Date.now(),
    status: "pending",
    retries: 0,
    ...additional,
  };
}

/**
 * Add common fields to optimistic data (timestamps, hotel context)
 */
export function enrichOptimisticData(
  data: Record<string, unknown>,
  action: "create" | "update",
  context: {
    id?: string;
    hotelId?: string;
  } = {}
): Record<string, unknown> {
  const now = new Date().toISOString();

  const enriched: Record<string, unknown> = {
    ...data,
    updated_at: now,
  };

  // Add creation-specific fields
  if (action === "create") {
    enriched.id = context.id || generateOptimisticId("rec");
    enriched.created_at = now;
  } else if (context.id) {
    enriched.id = context.id;
  }

  // Add hotel context if provided
  if (context.hotelId && !data.hotel_id) {
    enriched.hotel_id = context.hotelId;
  }

  return enriched;
}

/**
 * Handle optimistic update errors with consistent patterns
 */
export async function handleOptimisticOperation<T>(
  operation: () => Promise<T>,
  cleanup: {
    optimisticId: string;
    confirmUpdate: (id: string) => void;
    rejectUpdate: (id: string, error?: string) => void;
    onSuccess?: (data: T) => void;
    onError?: (error: RealtimeError) => void;
    table: string;
    operationType: string;
  }
): Promise<T> {
  try {
    const result = await operation();

    // Confirm optimistic update on success
    cleanup.confirmUpdate(cleanup.optimisticId);
    cleanup.onSuccess?.(result);

    return result;
  } catch (error) {
    // Rollback optimistic update on failure
    const errorMessage =
      error instanceof Error
        ? error.message
        : `Failed to ${cleanup.operationType} record`;

    cleanup.rejectUpdate(cleanup.optimisticId, errorMessage);

    const realtimeError = createRealtimeError(
      "optimistic_update",
      errorMessage,
      cleanup.table
    );

    cleanup.onError?.(realtimeError);
    throw error;
  }
}

/**
 * Simulate database operation (for development/testing)
 * Replace this with actual BaseService calls in production
 */
export async function simulateDatabaseOperation(
  action: "create" | "update" | "delete",
  delay = 500
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Simulate occasional failures for testing
  if (Math.random() < 0.1) {
    // 10% failure rate
    throw new Error(`Simulated ${action} operation failed`);
  }
}

/**
 * Extract common useCallback dependencies to reduce hook complexity
 */
export function getOptimisticUpdateDependencies(
  options: Record<string, unknown>,
  contextMethods: {
    addOptimisticUpdate: (update: OptimisticUpdate) => void;
    confirmOptimisticUpdate: (id: string) => void;
    rejectOptimisticUpdate: (id: string, error?: string) => void;
  }
) {
  return [
    options,
    contextMethods.addOptimisticUpdate,
    contextMethods.confirmOptimisticUpdate,
    contextMethods.rejectOptimisticUpdate,
  ];
}

/**
 * Common pattern for filtering pending operations
 */
export function getPendingOperations(
  optimisticUpdates: Map<string, OptimisticUpdate[]>,
  table: string
): OptimisticUpdate[] {
  const tableUpdates = optimisticUpdates.get(table) || [];
  return tableUpdates.filter((update) => update.status === "pending");
}
