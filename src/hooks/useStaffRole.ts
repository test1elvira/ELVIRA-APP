// Staff Role Hook
// Centralized hook for fetching and managing staff role/position data

import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "./useAuth";

export interface StaffRoleData {
  position: string;
  id: string;
  department?: string;
  // Add other hotel_staff fields as needed
}

export interface UseStaffRoleReturn {
  staffRole: StaffRoleData | null;
  position: string | null;
  isHotelAdmin: boolean;
  isHotelStaff: boolean;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Custom hook for managing staff role data with caching and error handling
 * Provides role-based boolean flags and complete staff data
 */
export function useStaffRole(): UseStaffRoleReturn {
  const [staffRole, setStaffRole] = useState<StaffRoleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchStaffRole = useCallback(async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Fetch staff role data from hotel_staff table
      const { data, error: fetchError } = (await supabase
        .from("hotel_staff")
        .select("id, position, department")
        .eq("id", user.id)
        .single()) as {
        data: StaffRoleData | null;
        error: unknown;
      };

      if (fetchError) {
        throw new Error("Failed to fetch staff role data");
      }

      if (data) {
        setStaffRole(data);
      } else {
        setError("No staff role data found for user");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
      console.error("Error fetching staff role:", err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Fetch data when user changes
  useEffect(() => {
    fetchStaffRole();
  }, [fetchStaffRole]);

  // Derived values for easy role checking
  const position = staffRole?.position || null;
  const isHotelAdmin = position === "Hotel Admin";
  const isHotelStaff = position === "Hotel Staff";

  return {
    staffRole,
    position,
    isHotelAdmin,
    isHotelStaff,
    loading,
    error,
    refetch: fetchStaffRole,
  };
}
