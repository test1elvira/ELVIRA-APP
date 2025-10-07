// Centralized Supabase client configuration
// This file will contain the main Supabase client instance used throughout the application

import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types/database";
import { REALTIME_CONFIG } from "../config/realtime.config";

// Environment variables validation
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error("Missing VITE_SUPABASE_URL environment variable");
}

if (!supabaseAnonKey) {
  throw new Error("Missing VITE_SUPABASE_ANON_KEY environment variable");
}

/**
 * Typed Supabase client with enhanced real-time configuration
 *
 * Features:
 * - Full TypeScript support for all database operations
 * - Optimized real-time subscriptions with configurable limits
 * - Built-in authentication state management
 * - Row Level Security (RLS) support
 * - Connection quality monitoring
 */
export const supabase: SupabaseClient<Database> = createClient<Database>(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      // Automatically refresh tokens
      autoRefreshToken: true,

      // Persist session in localStorage
      persistSession: true,

      // Detect session changes (login/logout)
      detectSessionInUrl: true,

      // Storage key for session persistence
      storageKey: "elba-auth-token",
    },

    realtime: {
      // Global real-time configuration
      params: {
        eventsPerSecond:
          REALTIME_CONFIG.SUBSCRIPTION.EVENTS_PER_SECOND.MODERATE,
      },

      // Heartbeat to keep connection alive
      heartbeatIntervalMs: REALTIME_CONFIG.SUBSCRIPTION.HEARTBEAT_INTERVAL_MS,

      // Timeout for real-time operations
      timeout: 10000,
    },

    db: {
      // Schema to use (public by default)
      schema: "public",
    },

    global: {
      // Custom headers for all requests
      headers: {
        "X-Client-Info": "elba-hotel-management",
      },
    },
  }
);

/**
 * Authentication helper functions
 */
export const auth = {
  /**
   * Get current user session
   */
  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  /**
   * Get current user profile with role information
   */
  async getCurrentProfile() {
    const session = await this.getSession();
    if (!session?.user?.id) return null;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get current user's hotel staff information (if applicable)
   */
  async getCurrentStaffInfo() {
    const session = await this.getSession();
    if (!session?.user?.id) return null;

    const { data, error } = await supabase
      .from("hotel_staff")
      .select(
        `
        *,
        personal_data:hotel_staff_personal_data(*),
        hotel:hotels(*),
        profile:profiles(*)
      `
      )
      .eq("id", session.user.id)
      .single();

    if (error && error.code !== "PGRST116") throw error;
    return data;
  },

  /**
   * Sign out user and clean up subscriptions
   */
  async signOut() {
    // Clean up any active real-time subscriptions
    supabase.removeAllChannels();

    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },
};

/**
 * Real-time subscription helpers
 */
export const realtime = {
  /**
   * Create an optimized channel for a specific table
   */
  createChannel(table: string) {
    return supabase.channel(`realtime:${table}`, {
      config: {
        broadcast: { self: true },
        presence: { key: "user_id" },
      },
    });
  },

  /**
   * Subscribe to table changes with RLS filtering
   */
  subscribeToTable(
    table: keyof Database["public"]["Tables"],
    callback: (payload: {
      eventType: "INSERT" | "UPDATE" | "DELETE";
      new: Record<string, unknown> | null;
      old: Record<string, unknown> | null;
    }) => void,
    filter?: string
  ) {
    const channel = this.createChannel(table as string);

    channel.on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: table as string,
        filter: filter,
      },
      callback
    );

    return channel.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        console.log(`✅ Subscribed to ${table} changes`);
      } else if (status === "CHANNEL_ERROR") {
        console.error(`❌ Failed to subscribe to ${table} changes`);
      }
    });
  },
};

/**
 * Database query helpers with error handling
 */
export const db = {
  /**
   * Safe query executor with error logging
   */
  async safeQuery<T>(
    queryFn: () => Promise<{ data: T | null; error: Error | null }>
  ): Promise<T | null> {
    try {
      const { data, error } = await queryFn();

      if (error) {
        if (REALTIME_CONFIG.ERROR_HANDLING.LOG_ERRORS) {
          console.error("Database query error:", error);
        }
        throw error;
      }

      return data;
    } catch (error) {
      if (REALTIME_CONFIG.ERROR_HANDLING.LOG_ERRORS) {
        console.error("Database operation failed:", error);
      }
      throw error;
    }
  },

  /**
   * Get user's accessible hotels (based on role and permissions)
   */
  async getUserHotels(userId: string) {
    return this.safeQuery(async () => {
      const result = await supabase
        .from("hotel_staff")
        .select(
          `
          hotel:hotels(*)
        `
        )
        .eq("id", userId);

      return result;
    });
  },
};

// Default export for convenience
export default supabase;

// Type exports for use in other files
export type SupabaseClientType = typeof supabase;
