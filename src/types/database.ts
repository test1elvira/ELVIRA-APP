// Database type definitions
// Contains TypeScript interfaces for all Supabase database tables and operations

/**
 * User role types based on profiles table enum
 */
export type UserRole =
  | "elvira_admin"
  | "elvira_employee"
  | "hotel_admin"
  | "hotel_staff"
  | "restaurant_admin"
  | "agency_admin"
  | "guest";

/**
 * Hotel staff status types
 */
export type StaffStatus = "active" | "inactive" | "terminated";

/**
 * Main Database interface following Supabase structure
 */
export interface Database {
  public: {
    Tables: {
      // Profiles table (linked to Supabase auth.users)
      profiles: {
        Row: {
          id: string; // UUID, matches auth.users.id
          email: string;
          role: UserRole;
          hotel_id: string | null;
          full_name: string;
          created_at: string;
          updated_at: string;
          last_login: string | null;
          active: boolean;
        };
        Insert: {
          id: string;
          email: string;
          role?: UserRole; // defaults to 'hotel_staff'
          hotel_id?: string | null;
          full_name: string;
          created_at?: string;
          updated_at?: string;
          last_login?: string | null;
          active?: boolean; // defaults to true
        };
        Update: {
          id?: string;
          email?: string;
          role?: UserRole;
          hotel_id?: string | null;
          full_name?: string;
          created_at?: string;
          updated_at?: string;
          last_login?: string | null;
          active?: boolean;
        };
      };

      // Hotels table
      hotels: {
        Row: {
          id: string; // UUID
          owner_id: string; // UUID, references profiles.id
          name: string;
          contact_email: string | null;
          phone_number: string | null;
          reception_phone: string | null;
          website: string | null;
          city: string | null;
          zip_code: string | null;
          country: string | null;
          address: string | null;
          official_languages: string[] | null;
          description: string | null;
          services: string[] | null;
          stripe_account_id: string | null;
          created_at: string;
          updated_at: string;
          main_contact: string | null;
          is_active: boolean;
          location: unknown | null; // PostGIS geography type
          currency: string | null;
          number_rooms: number | null;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          contact_email?: string | null;
          phone_number?: string | null;
          reception_phone?: string | null;
          website?: string | null;
          city?: string | null;
          zip_code?: string | null;
          country?: string | null;
          address?: string | null;
          official_languages?: string[] | null;
          description?: string | null;
          services?: string[] | null;
          stripe_account_id?: string | null;
          created_at?: string;
          updated_at?: string;
          main_contact?: string | null;
          is_active?: boolean;
          location?: unknown | null;
          currency?: string | null;
          number_rooms?: number | null;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          contact_email?: string | null;
          phone_number?: string | null;
          reception_phone?: string | null;
          website?: string | null;
          city?: string | null;
          zip_code?: string | null;
          country?: string | null;
          address?: string | null;
          official_languages?: string[] | null;
          description?: string | null;
          services?: string[] | null;
          stripe_account_id?: string | null;
          created_at?: string;
          updated_at?: string;
          main_contact?: string | null;
          is_active?: boolean;
          location?: unknown | null;
          currency?: string | null;
          number_rooms?: number | null;
        };
      };

      // Hotel staff table
      hotel_staff: {
        Row: {
          id: string; // UUID, matches profiles.id
          hotel_id: string; // UUID, references hotels.id
          employee_id: string;
          position: string;
          department: string;
          status: StaffStatus;
          hire_date: string; // date
          last_working_day: string | null; // date
          consent_date: string | null;
          created_at: string;
          updated_at: string;
          created_by: string | null;
        };
        Insert: {
          id: string;
          hotel_id: string;
          employee_id: string;
          position: string;
          department: string;
          status?: StaffStatus; // defaults to 'active'
          hire_date?: string; // defaults to CURRENT_DATE
          last_working_day?: string | null;
          consent_date?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          hotel_id?: string;
          employee_id?: string;
          position?: string;
          department?: string;
          status?: StaffStatus;
          hire_date?: string;
          last_working_day?: string | null;
          consent_date?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
      };

      // Hotel staff personal data table
      hotel_staff_personal_data: {
        Row: {
          id: string; // UUID
          staff_id: string; // UUID, references hotel_staff.id
          first_name: string;
          last_name: string;
          date_of_birth: string | null; // date
          email: string;
          phone_number: string | null;
          city: string | null;
          zip_code: string | null;
          country: string | null;
          address: string | null;
          data_retention_until: string | null; // date, defaults to CURRENT_DATE + '7 years'
          created_at: string;
          updated_at: string;
          avatar_url: string | null;
          emergency_contact_name: string | null;
          emergency_contact_number: string | null;
        };
        Insert: {
          id?: string;
          staff_id: string;
          first_name: string;
          last_name: string;
          date_of_birth?: string | null;
          email: string;
          phone_number?: string | null;
          city?: string | null;
          zip_code?: string | null;
          country?: string | null;
          address?: string | null;
          data_retention_until?: string | null;
          created_at?: string;
          updated_at?: string;
          avatar_url?: string | null;
          emergency_contact_name?: string | null;
          emergency_contact_number?: string | null;
        };
        Update: {
          id?: string;
          staff_id?: string;
          first_name?: string;
          last_name?: string;
          date_of_birth?: string | null;
          email?: string;
          phone_number?: string | null;
          city?: string | null;
          zip_code?: string | null;
          country?: string | null;
          address?: string | null;
          data_retention_until?: string | null;
          created_at?: string;
          updated_at?: string;
          avatar_url?: string | null;
          emergency_contact_name?: string | null;
          emergency_contact_number?: string | null;
        };
      };

      // Announcements table (multi-tenant with hotel_id)
      announcements: {
        Row: {
          id: string; // UUID
          hotel_id: string; // UUID, references hotels.id
          title: string;
          description: string | null;
          is_active: boolean; // defaults to true
          created_at: string;
          updated_at: string;
          created_by: string | null; // UUID, references profiles.id
        };
        Insert: {
          id?: string;
          hotel_id: string;
          title: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          hotel_id?: string;
          title?: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      user_role: UserRole;
      staff_status: StaffStatus;
    };
  };
}

// Helper types for easier usage
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

// Specific table types for convenience
export type Profile = Tables<"profiles">;
export type Hotel = Tables<"hotels">;
export type HotelStaff = Tables<"hotel_staff">;
export type HotelStaffPersonalData = Tables<"hotel_staff_personal_data">;
export type Announcement = Tables<"announcements">;

// Combined types for complex operations
export interface StaffWithPersonalData extends HotelStaff {
  personal_data?: HotelStaffPersonalData;
  profile?: Profile;
}

export interface HotelWithStaff extends Hotel {
  staff?: StaffWithPersonalData[];
  owner?: Profile;
}

export interface AnnouncementWithAuthor extends Announcement {
  author?: Profile;
  hotel?: Hotel;
}

// Multi-tenant context types
export interface HotelContext {
  hotel_id: string;
  user_id: string;
  user_role: UserRole;
}

// Base interface for all hotel-scoped tables
export interface HotelScopedTable {
  hotel_id: string;
  created_by?: string | null;
}
