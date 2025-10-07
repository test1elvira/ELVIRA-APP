// Navigation Settings Mapping
// Central configuration that maps navigation items to their corresponding settings toggles

import { MenuSettings } from "../contexts/MenuSettingsContext";
import { AccessPermissions } from "../hooks/useRoleBasedAccess";

export interface NavigationSettingsMap {
  [navigationId: string]: keyof MenuSettings | null;
}

/**
 * Maps navigation item IDs to their corresponding settings keys
 * If null, the item is always visible (only controlled by permissions)
 */
export const NAVIGATION_SETTINGS_MAPPING: NavigationSettingsMap = {
  // Always visible items (only controlled by permissions)
  overview: null,
  "hotel-staff": null,
  "chat-management": null,
  "guest-management": null,
  settings: null,
  "third-party-management": null,
  "ai-support": null,

  // Items controlled by settings toggles
  amenities: "hotelAmenities",
  "hotel-restaurant": "roomServiceRestaurant",
  "hotel-shop": "hotelShop",
  announcements: "hotelAnnouncements",
  "qa-recommendations": "qaAssistant",
  "emergency-contacts": "emergencyContacts",
};

/**
 * Helper function to check if a navigation item should be visible
 * based on both permissions and settings
 */
export const isNavigationItemVisible = (
  navigationId: string,
  permissions: AccessPermissions,
  settings: MenuSettings
): boolean => {
  // First check permissions
  const hasPermission = checkNavigationPermission(navigationId, permissions);
  if (!hasPermission) {
    return false;
  }

  // Then check settings toggle (if applicable)
  const settingsKey = NAVIGATION_SETTINGS_MAPPING[navigationId];
  if (settingsKey === null) {
    // Item is not controlled by settings, show if user has permission
    return true;
  }

  // Item is controlled by settings, check the toggle state
  return settings[settingsKey] === true;
};

/**
 * Helper function to check if user has permission to view a navigation item
 */
const checkNavigationPermission = (
  navigationId: string,
  permissions: AccessPermissions
): boolean => {
  switch (navigationId) {
    case "overview":
      return permissions.canViewOverview;
    case "hotel-staff":
      return permissions.canViewHotelStaff;
    case "chat-management":
      return permissions.canViewChatManagement;
    case "guest-management":
      return permissions.canViewGuestManagement;
    case "amenities":
      return permissions.canViewAmenities;
    case "hotel-restaurant":
      return permissions.canViewHotelRestaurant;
    case "hotel-shop":
      return permissions.canViewHotelShop;
    case "announcements":
      return permissions.canViewAnnouncements;
    case "qa-recommendations":
      return permissions.canViewQARecommendations;
    case "emergency-contacts":
      return permissions.canViewEmergencyContacts;
    case "settings":
      return permissions.canViewSettings;
    case "third-party-management":
      return permissions.canViewThirdPartyManagement;
    case "ai-support":
      return permissions.canViewAISupport;
    default:
      return false;
  }
};
