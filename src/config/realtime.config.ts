// Real-time configuration settings
// Contains configuration for real-time subscriptions, optimistic updates, and error handling

/**
 * Configuration for real-time features across the hotel management system
 */
export const REALTIME_CONFIG = {
  /**
   * Database tables organized by real-time priority
   * CRITICAL: Require immediate real-time updates (user interactions, messaging)
   * MODERATE: Business operations that benefit from real-time updates
   * LOW: Configuration and reference data that changes infrequently
   */
  TABLES: {
    // User & Authentication Tables
    PROFILES: "profiles",
    HOTEL_STAFF: "hotel_staff",
    HOTEL_STAFF_PERSONAL_DATA: "hotel_staff_personal_data",
    HOTELS: "hotels",

    // Future tables (based on your table list)
    ANNOUNCEMENTS: "announcements",
    STAFF_MESSAGES: "staff_messages",
    GUEST_MESSAGES: "guest_messages",
    STAFF_CONVERSATIONS: "staff_conversations",
    GUEST_CONVERSATION: "guest_conversation",
    ROOM_CLEANING_STATUS: "room_cleaning_status",
    STAFF_SCHEDULES: "staff_schedules",

    // Booking & Operations
    TOUR_BOOKINGS: "tour_bookings",
    EXTERNAL_RESTAURANT_BOOKINGS: "external_restaurant_bookings",
    SHOP_ORDERS: "shop_orders",

    // Reference Data
    MENU_ITEMS: "menu_items",
    PRODUCTS: "products",
    TOURS: "tours",
    RESTAURANTS: "restaurants",
  } as const,

  /**
   * Real-time subscription priorities
   */
  PRIORITIES: {
    CRITICAL: [
      "staff_messages",
      "guest_messages",
      "staff_conversations",
      "guest_conversation",
      "announcements",
      "emergency_contacts",
    ],
    MODERATE: [
      "hotel_staff",
      "room_cleaning_status",
      "staff_schedules",
      "tour_bookings",
      "external_restaurant_bookings",
      "shop_orders",
      "tasks",
    ],
    LOW: [
      "profiles",
      "hotels",
      "hotel_staff_personal_data",
      "menu_items",
      "products",
      "tours",
      "restaurants",
      "hotel_settings",
    ],
  } as const,

  /**
   * Subscription settings for different table types
   */
  SUBSCRIPTION: {
    // Events per second limit to prevent overwhelming the client
    EVENTS_PER_SECOND: {
      CRITICAL: 20, // High frequency for messaging
      MODERATE: 10, // Standard for business operations
      LOW: 5, // Conservative for reference data
    },

    // Retry configuration for failed subscriptions
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY_MS: 1000,

    // Connection timeout settings
    HEARTBEAT_INTERVAL_MS: 30000,
    RECONNECT_DELAY_MS: 5000,
  },

  /**
   * Optimistic update configuration
   */
  OPTIMISTIC_UPDATE: {
    // How long to wait before considering an update failed
    TIMEOUT_MS: 8000,

    // Maximum number of pending optimistic updates per table
    MAX_PENDING_PER_TABLE: 10,

    // Tables that support optimistic updates
    ENABLED_TABLES: [
      "announcements",
      "hotel_staff",
      "hotel_staff_personal_data",
      "staff_messages",
      "guest_messages",
      "room_cleaning_status",
      "staff_schedules",
    ],
  },

  /**
   * Error handling and logging configuration
   */
  ERROR_HANDLING: {
    // Show toast notifications for errors
    SHOW_TOAST_NOTIFICATIONS: true,

    // Log errors to console in development
    LOG_ERRORS: process.env.NODE_ENV === "development",

    // Fall back to polling if real-time fails
    FALLBACK_TO_POLLING: true,
    POLLING_INTERVAL_MS: 30000,

    // Maximum number of consecutive errors before disabling real-time
    MAX_CONSECUTIVE_ERRORS: 5,
  },

  /**
   * Performance optimization settings
   */
  PERFORMANCE: {
    // Batch multiple updates into single UI refresh
    BATCH_UPDATE_DELAY_MS: 100,

    // Maximum number of records to handle in real-time per table
    MAX_REALTIME_RECORDS: 1000,

    // Enable/disable real-time based on connection quality
    ADAPTIVE_QUALITY: true,

    // Debounce rapid updates to prevent UI thrashing
    UPDATE_DEBOUNCE_MS: 50,
  },

  /**
   * Authentication and security settings
   */
  SECURITY: {
    // Row Level Security filters for real-time subscriptions
    RLS_ENABLED: true,

    // User context for filtering data (based on user ID)
    USER_CONTEXT_REQUIRED: [
      "profiles",
      "hotel_staff",
      "hotel_staff_personal_data",
    ],

    // Hotel context for multi-tenant filtering (all hotel-scoped tables)
    HOTEL_CONTEXT_REQUIRED: [
      "announcements",
      "hotel_staff",
      "hotel_staff_personal_data",
      "staff_messages",
      "guest_messages",
      "staff_conversations",
      "guest_conversation",
      "room_cleaning_status",
      "staff_schedules",
      "tour_bookings",
      "external_restaurant_bookings",
      "shop_orders",
      "menu_items",
      "products",
    ],

    // Tables that require both hotel_id AND user permissions
    STRICT_ACCESS_CONTROL: [
      "hotel_staff_personal_data",
      "staff_messages",
      "guest_messages",
    ],
  },
} as const;

// Type exports for use in other files
export type RealtimeTable =
  (typeof REALTIME_CONFIG.TABLES)[keyof typeof REALTIME_CONFIG.TABLES];
export type RealtimePriority = keyof typeof REALTIME_CONFIG.PRIORITIES;
export type OptimisticTable =
  (typeof REALTIME_CONFIG.OPTIMISTIC_UPDATE.ENABLED_TABLES)[number];

/**
 * Helper function to get priority level for a table
 */
export function getTablePriority(table: string): RealtimePriority {
  const criticalTables = REALTIME_CONFIG.PRIORITIES
    .CRITICAL as readonly string[];
  const moderateTables = REALTIME_CONFIG.PRIORITIES
    .MODERATE as readonly string[];

  if (criticalTables.includes(table)) return "CRITICAL";
  if (moderateTables.includes(table)) return "MODERATE";
  return "LOW";
}

/**
 * Helper function to check if a table supports optimistic updates
 */
export function supportsOptimisticUpdates(table: string): boolean {
  return REALTIME_CONFIG.OPTIMISTIC_UPDATE.ENABLED_TABLES.includes(
    table as OptimisticTable
  );
}

/**
 * Helper function to check if a table requires hotel context filtering
 */
export function requiresHotelContext(table: string): boolean {
  const hotelTables = REALTIME_CONFIG.SECURITY
    .HOTEL_CONTEXT_REQUIRED as readonly string[];
  return hotelTables.includes(table);
}

/**
 * Helper function to check if a table requires user context filtering
 */
export function requiresUserContext(table: string): boolean {
  const userTables = REALTIME_CONFIG.SECURITY
    .USER_CONTEXT_REQUIRED as readonly string[];
  return userTables.includes(table);
}

/**
 * Helper function to check if a table requires strict access control
 */
export function requiresStrictAccessControl(table: string): boolean {
  const strictTables = REALTIME_CONFIG.SECURITY
    .STRICT_ACCESS_CONTROL as readonly string[];
  return strictTables.includes(table);
}

/**
 * Generate RLS filter string for real-time subscriptions
 */
export function generateRLSFilter(
  table: string,
  context: {
    hotel_id?: string;
    user_id?: string;
    user_role?: string;
  }
): string | undefined {
  const filters: string[] = [];

  // Add hotel_id filter for multi-tenant tables
  if (requiresHotelContext(table) && context.hotel_id) {
    filters.push(`hotel_id=eq.${context.hotel_id}`);
  }

  // Add user_id filter for user-specific tables
  if (requiresUserContext(table) && context.user_id) {
    // Different filtering strategies based on table
    if (table === "profiles") {
      filters.push(`id=eq.${context.user_id}`);
    } else if (
      table === "hotel_staff" ||
      table === "hotel_staff_personal_data"
    ) {
      filters.push(`id=eq.${context.user_id}`);
    } else if (table.includes("staff_") && context.user_id) {
      filters.push(`created_by=eq.${context.user_id}`);
    }
  }

  // For strict access control, ensure user has permission to access the data
  if (requiresStrictAccessControl(table)) {
    // Additional logic based on user role and permissions
    if (context.user_role === "hotel_admin") {
      // Hotel admins can see all data for their hotel
      // Filter already applied above via hotel_id
    } else if (context.user_role === "hotel_staff") {
      // Regular staff can only see their own personal data
      if (table === "hotel_staff_personal_data" && context.user_id) {
        filters.push(`staff_id=eq.${context.user_id}`);
      }
    }
  }

  return filters.length > 0 ? filters.join(",") : undefined;
}
