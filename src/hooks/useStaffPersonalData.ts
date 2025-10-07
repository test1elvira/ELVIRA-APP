// Hook to fetch staff personal data from database
// Gets first_name and last_name from hotel_staff_personal_data table

import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "./useAuth";

interface StaffPersonalData {
  first_name: string;
  last_name: string;
  staff_id: string;
}

export const useStaffPersonalData = () => {
  const { user } = useAuth();
  const [personalData, setPersonalData] = useState<StaffPersonalData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPersonalData = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch personal data where profiles.id = hotel_staff_personal_data.staff_id
        const { data, error: fetchError } = await supabase
          .from("hotel_staff_personal_data")
          .select("first_name, last_name, staff_id")
          .eq("staff_id", user.id)
          .single();

        if (fetchError) {
          console.error("Error fetching staff personal data:", fetchError);
          setError(fetchError.message);
          return;
        }

        setPersonalData(data);
      } catch (err) {
        console.error("Error in useStaffPersonalData:", err);
        setError("Failed to fetch staff personal data");
      } finally {
        setLoading(false);
      }
    };

    fetchPersonalData();
  }, [user?.id]);

  // Helper to get full name
  const getFullName = () => {
    if (personalData?.first_name && personalData?.last_name) {
      return `${personalData.first_name} ${personalData.last_name}`;
    }
    return user?.full_name || user?.email?.split("@")[0] || "User";
  };

  // Helper to get initials
  const getInitials = () => {
    if (personalData?.first_name && personalData?.last_name) {
      return `${personalData.first_name[0]}${personalData.last_name[0]}`.toUpperCase();
    }
    const fallbackName =
      user?.full_name || user?.email?.split("@")[0] || "User";
    return fallbackName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return {
    personalData,
    loading,
    error,
    getFullName,
    getInitials,
  };
};
