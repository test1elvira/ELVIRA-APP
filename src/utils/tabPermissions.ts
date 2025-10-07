// Tab Permissions Utilities
// Helper functions for creating role-based tab permission configurations

import type { AccessPermissions } from "../hooks/useRoleBasedAccess";

export interface TabPermission {
  tabId: string;
  requiredPermission: keyof AccessPermissions;
}

// Helper functions to create common permission mappings
export function createHotelStaffTabPermissions(): TabPermission[] {
  return [
    { tabId: "staff-management", requiredPermission: "canViewAllStaffTabs" },
    { tabId: "task-assignment", requiredPermission: "canViewTaskManagement" },
    { tabId: "schedule", requiredPermission: "canViewSchedule" },
    { tabId: "absence", requiredPermission: "canViewAbsence" },
  ];
}

export function createSettingsTabPermissions(): TabPermission[] {
  return [
    { tabId: "profile", requiredPermission: "canViewProfileSettings" },
    { tabId: "control-panel", requiredPermission: "canViewControlPanel" },
  ];
}
