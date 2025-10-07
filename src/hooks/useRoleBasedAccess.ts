// Role-Based Access Control Hook
// Centralized logic for determining user permissions and access levels

import { useMemo } from "react";
import { useStaffRole } from "./useStaffRole";

export interface AccessPermissions {
  // Navigation permissions
  canViewOverview: boolean;
  canViewHotelStaff: boolean;
  canViewChatManagement: boolean;
  canViewGuestManagement: boolean;
  canViewAmenities: boolean;
  canViewHotelRestaurant: boolean;
  canViewHotelShop: boolean;
  canViewAnnouncements: boolean;
  canViewQARecommendations: boolean;
  canViewEmergencyContacts: boolean;
  canViewSettings: boolean;
  canViewThirdPartyManagement: boolean;
  canViewAISupport: boolean;

  // Tab-level permissions
  canViewAllStaffTabs: boolean;
  canViewTaskManagement: boolean;
  canViewSchedule: boolean;
  canViewAbsence: boolean;
  canViewControlPanel: boolean;
  canViewProfileSettings: boolean;

  // General permissions
  canViewAdminFeatures: boolean;
  hasFullAccess: boolean;
}

export interface UseRoleBasedAccessReturn {
  permissions: AccessPermissions;
  isHotelAdmin: boolean;
  isHotelStaff: boolean;
  position: string | null;
  loading: boolean;
  error: string | null;
}

/**
 * Custom hook for role-based access control
 * Returns detailed permissions based on user's staff position
 */
export function useRoleBasedAccess(): UseRoleBasedAccessReturn {
  const { position, isHotelAdmin, isHotelStaff, loading, error } =
    useStaffRole();

  const permissions: AccessPermissions = useMemo(() => {
    // Hotel Admin has full access to everything
    if (isHotelAdmin) {
      return {
        // Navigation permissions - all true for Hotel Admin
        canViewOverview: true,
        canViewHotelStaff: true,
        canViewChatManagement: true,
        canViewGuestManagement: true,
        canViewAmenities: true,
        canViewHotelRestaurant: true,
        canViewHotelShop: true,
        canViewAnnouncements: true,
        canViewQARecommendations: true,
        canViewEmergencyContacts: true,
        canViewSettings: true,
        canViewThirdPartyManagement: true,
        canViewAISupport: true,

        // Tab-level permissions - all true for Hotel Admin
        canViewAllStaffTabs: true,
        canViewTaskManagement: true,
        canViewSchedule: true,
        canViewAbsence: true,
        canViewControlPanel: true,
        canViewProfileSettings: true,

        // General permissions
        canViewAdminFeatures: true,
        hasFullAccess: true,
      };
    }

    // Hotel Staff has limited access
    if (isHotelStaff) {
      return {
        // Navigation permissions - limited for Hotel Staff
        canViewOverview: false,
        canViewHotelStaff: true,
        canViewChatManagement: true,
        canViewGuestManagement: true,
        canViewAmenities: true,
        canViewHotelRestaurant: true,
        canViewHotelShop: true,
        canViewAnnouncements: true,
        canViewQARecommendations: true,
        canViewEmergencyContacts: true,
        canViewSettings: true,
        canViewThirdPartyManagement: false,
        canViewAISupport: false,

        // Tab-level permissions - limited for Hotel Staff
        canViewAllStaffTabs: false,
        canViewTaskManagement: true,
        canViewSchedule: true,
        canViewAbsence: true,
        canViewControlPanel: false,
        canViewProfileSettings: true,

        // General permissions
        canViewAdminFeatures: false,
        hasFullAccess: false,
      };
    }

    // Default permissions for unknown roles
    return {
      canViewOverview: false,
      canViewHotelStaff: false,
      canViewChatManagement: false,
      canViewGuestManagement: false,
      canViewAmenities: false,
      canViewHotelRestaurant: false,
      canViewHotelShop: false,
      canViewAnnouncements: false,
      canViewQARecommendations: false,
      canViewEmergencyContacts: false,
      canViewSettings: false,
      canViewThirdPartyManagement: false,
      canViewAISupport: false,
      canViewAllStaffTabs: false,
      canViewTaskManagement: false,
      canViewSchedule: false,
      canViewAbsence: false,
      canViewControlPanel: false,
      canViewProfileSettings: true, // Everyone can see profile
      canViewAdminFeatures: false,
      hasFullAccess: false,
    };
  }, [isHotelAdmin, isHotelStaff]);

  return {
    permissions,
    isHotelAdmin,
    isHotelStaff,
    position,
    loading,
    error,
  };
}
