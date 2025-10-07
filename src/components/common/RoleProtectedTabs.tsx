// Role Protected Tabs Component
// Reusable component that handles role-based tab filtering and access control

import React, { useState, useEffect, useMemo } from "react";
import { Tabs, type Tab } from "../common/Tabs";
import { useRoleBasedAccess } from "../../hooks/useRoleBasedAccess";

import type { TabPermission } from "../../utils/tabPermissions";

export interface RoleProtectedTabsProps {
  tabs: Tab[];
  defaultActiveTab?: string;
  tabPermissions: TabPermission[];
  onTabChange?: (tabId: string) => void;
  fallbackTab?: string; // Tab to show if user has no access to any tabs
}

/**
 * Role-protected tabs component that automatically filters tabs based on user permissions
 * Handles automatic tab switching when user doesn't have access to current tab
 */
export const RoleProtectedTabs: React.FC<RoleProtectedTabsProps> = ({
  tabs,
  defaultActiveTab,
  tabPermissions,
  onTabChange,
  fallbackTab,
}) => {
  const { permissions, loading } = useRoleBasedAccess();
  const [activeTab, setActiveTab] = useState(
    defaultActiveTab || tabs[0]?.id || ""
  );

  // Filter tabs based on permissions
  const filteredTabs = useMemo(() => {
    if (loading) return []; // Don't show tabs while loading

    return tabs.filter((tab) => {
      // Find permission requirement for this tab
      const tabPermission = tabPermissions.find((tp) => tp.tabId === tab.id);

      if (!tabPermission) {
        // If no permission requirement specified, allow access
        return true;
      }

      // Check if user has the required permission
      return permissions[tabPermission.requiredPermission];
    });
  }, [tabs, tabPermissions, permissions, loading]);

  // Update active tab if current tab is not available for user role
  useEffect(() => {
    if (filteredTabs.length === 0) return;

    const hasAccessToCurrentTab = filteredTabs.some(
      (tab) => tab.id === activeTab
    );

    if (!hasAccessToCurrentTab) {
      // Try fallback tab first, then first available tab
      const newActiveTab =
        fallbackTab && filteredTabs.some((tab) => tab.id === fallbackTab)
          ? fallbackTab
          : filteredTabs[0]?.id;

      if (newActiveTab) {
        setActiveTab(newActiveTab);
        onTabChange?.(newActiveTab);
      }
    }
  }, [filteredTabs, activeTab, fallbackTab, onTabChange]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  // Don't render anything while loading or if no tabs available
  if (loading || filteredTabs.length === 0) {
    return null;
  }

  return (
    <Tabs
      tabs={filteredTabs}
      activeTab={activeTab}
      onTabChange={handleTabChange}
    />
  );
};
