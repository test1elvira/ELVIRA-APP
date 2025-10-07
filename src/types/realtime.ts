// Real-time event and state type definitions
// Contains interfaces for real-time events, optimistic updates, and subscription management

import { RealtimeChannel } from "@supabase/supabase-js";
import { Database, HotelContext } from "./database";

/**
 * Real-time event from Supabase subscriptions
 * Generic type T represents the table row type
 */
export interface RealtimeEvent<T = Record<string, unknown>> {
  eventType: "INSERT" | "UPDATE" | "DELETE";
  new: T | null;
  old: T | null;
  table: string;
  timestamp: string;
  schema: string;
}

/**
 * Subscription status and metadata
 */
export interface RealtimeSubscription {
  id: string;
  table: string;
  channel: RealtimeChannel;
  status: "connecting" | "connected" | "disconnected" | "error";
  filter?: string;
  lastEvent?: string;
  errorCount: number;
  createdAt: string;
}

/**
 * Optimistic update for immediate UI feedback
 * Tracks pending operations before server confirmation
 */
export interface OptimisticUpdate<T = Record<string, unknown>> {
  id: string;
  table: string;
  action: "create" | "update" | "delete";
  data: T;
  originalData?: T;
  timestamp: number;
  status: "pending" | "confirmed" | "failed";
  retries: number;
  error?: string;
}

/**
 * Global realtime state management
 */
export interface RealtimeState {
  // Connection status
  isConnected: boolean;
  connectionQuality: "excellent" | "good" | "poor" | "offline";

  // Active subscriptions by table name
  subscriptions: Map<string, RealtimeSubscription>;

  // Optimistic updates queue
  optimisticUpdates: Map<string, OptimisticUpdate[]>;

  // Error tracking
  errors: RealtimeError[];

  // Performance metrics
  metrics: {
    totalEvents: number;
    eventsPerSecond: number;
    averageLatency: number;
    lastEventTime?: string;
  };

  // Multi-tenant context
  context?: HotelContext;
}

/**
 * Real-time error with context and recovery information
 */
export interface RealtimeError {
  id: string;
  type: "connection" | "subscription" | "optimistic_update" | "permission";
  message: string;
  table?: string;
  timestamp: string;
  recovered: boolean;
  retryable: boolean;
}

/**
 * Configuration for individual table subscriptions
 */
export interface SubscriptionConfig {
  table: keyof Database["public"]["Tables"];
  filter?: string;
  priority: "critical" | "moderate" | "low";
  optimisticUpdates: boolean;
  errorHandling: "retry" | "fallback" | "ignore";
}

/**
 * Hook options for useRealtimeData
 */
export interface RealtimeDataOptions<T> {
  // Table configuration
  table: keyof Database["public"]["Tables"];

  // Initial data loading
  initialFetch?: boolean;

  // Real-time subscription
  realtime?: boolean;

  // Filtering and sorting
  filter?: (item: T) => boolean;
  orderBy?: {
    column: keyof T;
    ascending?: boolean;
  };

  // Performance options
  limit?: number;
  offset?: number;

  // Multi-tenant context
  hotelId?: string;

  // Error handling
  onError?: (error: RealtimeError) => void;

  // Loading states
  onLoadingChange?: (loading: boolean) => void;
}

/**
 * Return type for useRealtimeData hook
 */
export interface RealtimeDataResult<T> {
  // Data state
  data: T[];
  loading: boolean;
  error: RealtimeError | null;

  // Subscription status
  connected: boolean;
  subscriptionStatus: RealtimeSubscription["status"];

  // Optimistic updates
  optimisticUpdates: OptimisticUpdate<T>[];
  hasPendingUpdates: boolean;

  // Actions
  refetch: () => Promise<void>;
  retry: () => void;

  // Metrics
  metrics: {
    totalRecords: number;
    lastUpdate?: string;
    eventsReceived: number;
  };
}

/**
 * Options for useOptimisticUpdate hook
 */
export interface OptimisticUpdateOptions {
  table: keyof Database["public"]["Tables"];

  // Timeout settings
  timeout?: number;
  maxRetries?: number;

  // Context for multi-tenant operations
  hotelId?: string;

  // Callbacks
  onSuccess?: <T>(data: T) => void;
  onError?: (error: RealtimeError) => void;
  onRetry?: (attempt: number) => void;

  // Validation
  validate?: <T>(data: T) => boolean | string;
}

/**
 * Return type for useOptimisticUpdate hook
 */
export interface OptimisticUpdateResult<T> {
  // CRUD operations
  create: (data: Omit<T, "id" | "created_at" | "updated_at">) => Promise<T>;
  update: (id: string, data: Partial<T>) => Promise<T>;
  remove: (id: string) => Promise<void>;

  // State
  isPending: boolean;
  pendingOperations: OptimisticUpdate<T>[];

  // Utils
  rollback: (updateId: string) => void;
  rollbackAll: () => void;
}

/**
 * Event handlers for RealtimeContext
 */
export interface RealtimeEventHandlers {
  onConnectionChange: (connected: boolean) => void;
  onError: (error: RealtimeError) => void;
  onSubscriptionChange: (subscriptions: RealtimeSubscription[]) => void;
  onOptimisticUpdate: (update: OptimisticUpdate) => void;
}

/**
 * Performance monitoring data
 */
export interface RealtimeMetrics {
  uptime: number;
  eventsProcessed: number;
  averageEventLatency: number;
  errorRate: number;
  subscriptionCount: number;
  optimisticUpdateSuccess: number;
  optimisticUpdateFailure: number;
}
