import { X, ChevronLeft, ChevronRight, LogOut, Bot } from "lucide-react";
import { useState, useMemo } from "react";
import { Avatar, SidebarButton } from "../common";
import { NavigationItem } from "../../types/navigation";
import { useAuth } from "../../hooks/useAuth";
import { useStaffPersonalData } from "../../hooks/useStaffPersonalData";
import { useRoleBasedAccess } from "../../hooks/useRoleBasedAccess";
import { useMenuSettings } from "../../contexts/MenuSettingsContext";
import { isNavigationItemVisible } from "../../constants/navigationSettingsMapping";

interface GenericSidebarProps {
  title: string;
  subtitle: string;
  systemLabel: string;
  navigationItems: NavigationItem[];
  activeItem?: string;
  onNavigate?: (itemId: string) => void;
  onClose?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const GenericSidebar = ({
  title,
  // subtitle, // Currently unused but kept for future use
  systemLabel,
  navigationItems,
  activeItem = "overview",
  onNavigate,
  onClose,
  isCollapsed = false,
  onToggleCollapse,
}: GenericSidebarProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { user, logout } = useAuth();
  const { getFullName, getInitials } = useStaffPersonalData();
  const { permissions, isHotelAdmin } = useRoleBasedAccess();
  const { settings } = useMenuSettings();

  const handleItemClick = (itemId: string) => {
    onNavigate?.(itemId);
  };

  // Role-based navigation filtering using permissions
  const filteredNavigationItems = useMemo(() => {
    // Get base navigation items (with AI Support for Hotel Admin)
    let baseNavigationItems = navigationItems;

    if (isHotelAdmin) {
      // Hotel Admin gets AI Support added, but still respects settings filtering
      const hasAiSupport = navigationItems.some(
        (item) => item.id === "ai-support"
      );

      if (!hasAiSupport) {
        // Add AI Support after Overview for Hotel Admin
        const overviewIndex = navigationItems.findIndex(
          (item) => item.id === "overview"
        );
        const itemsWithAiSupport = [...navigationItems];
        itemsWithAiSupport.splice(overviewIndex + 1, 0, {
          id: "ai-support",
          label: "AI SUPPORT",
          icon: Bot,
          path: "/hotel/ai-support",
        });
        baseNavigationItems = itemsWithAiSupport;
      }
    }

    // Filter items based on permissions AND settings (applies to all users including admins)
    return baseNavigationItems.filter((item) =>
      isNavigationItemVisible(item.id, permissions, settings)
    );
  }, [navigationItems, isHotelAdmin, permissions, settings]);

  const handleLogout = async () => {
    await logout();
  };

  // Get hotel name (fallback to prop for now)
  const getHotelName = () => {
    return title; // Use the title prop which contains hotel name
  };

  const initials = getInitials();

  return (
    <aside
      className={`h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-[220px]"
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed ? (
          <>
            <div className="flex items-center gap-3 min-w-0">
              <Avatar initials={initials} size="md" />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-gray-900 whitespace-nowrap overflow-hidden text-ellipsis">
                  {getFullName()}
                </span>
                <span className="text-xs text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis">
                  {getHotelName()}
                </span>
                <span className="text-xs text-gray-500 uppercase tracking-wide whitespace-nowrap overflow-hidden text-ellipsis">
                  {user?.role?.replace("_", " ") || "Staff"}
                </span>
              </div>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
                aria-label="Close sidebar"
              >
                <X size={18} />
              </button>
            )}
          </>
        ) : (
          <div className="w-full flex justify-center">
            <Avatar initials={initials} size="md" />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        <nav className="mt-2">
          {filteredNavigationItems.map((item) => {
            const isActive = activeItem === item.id;
            const isHovered = hoveredItem === item.id;

            return (
              <SidebarButton
                key={item.id}
                icon={item.icon}
                label={item.label}
                isActive={isActive}
                isHovered={isHovered}
                isCollapsed={isCollapsed}
                onClick={() => handleItemClick(item.id)}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                title={isCollapsed ? item.label : undefined}
              />
            );
          })}
        </nav>
      </div>

      <div className="border-t border-gray-200">
        {!isCollapsed && (
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="text-center">
              <span className="text-xs text-gray-400 uppercase tracking-wide block">
                {systemLabel}
              </span>
            </div>
          </div>
        )}
        <div className="p-4 space-y-2">
          {onToggleCollapse && (
            <SidebarButton
              icon={isCollapsed ? ChevronRight : ChevronLeft}
              label="Collapse"
              isCollapsed={isCollapsed}
              onClick={onToggleCollapse}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hover:bg-gray-50 rounded-lg"
            />
          )}
          <SidebarButton
            icon={LogOut}
            label="Log Out"
            isCollapsed={isCollapsed}
            onClick={handleLogout}
            title={isCollapsed ? "Log Out" : undefined}
            className="hover:bg-gray-50 rounded-lg"
          />
        </div>
      </div>
    </aside>
  );
};
