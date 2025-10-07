import { useState, useEffect, useMemo } from "react";
import { User, Settings as SettingsIcon } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  type Tab,
  SettingItem,
} from "../../components/common";
import { useRoleBasedAccess } from "../../hooks/useRoleBasedAccess";
import { useMenuSettings } from "../../contexts/MenuSettingsContext";
import { SETTINGS_SECTIONS_CONFIG } from "../../constants/settingsConfig";

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const { permissions } = useRoleBasedAccess();
  const { settings, updateSetting } = useMenuSettings();

  // Filter tabs based on user permissions
  const tabs: Tab[] = useMemo(() => {
    const profileContent = (
      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <User size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile</h3>
        <p className="text-gray-500">
          Manage your profile information and preferences.
        </p>
      </div>
    );

    const controlPanelContent = (
      <div className="p-6">
        {SETTINGS_SECTIONS_CONFIG.map((section, sectionIndex) => (
          <div
            key={section.title}
            className={
              sectionIndex < SETTINGS_SECTIONS_CONFIG.length - 1 ? "mb-8" : ""
            }
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {section.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {section.items.map((item) => (
                <SettingItem
                  key={item.id}
                  id={item.id}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  checked={settings[item.settingsKey]}
                  onChange={(checked) =>
                    updateSetting(item.settingsKey, checked)
                  }
                  actionButton={item.actionButton}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );

    const allTabs = [
      { id: "profile", label: "Profile", icon: User, content: profileContent },
      {
        id: "control-panel",
        label: "Control Panel",
        icon: SettingsIcon,
        content: controlPanelContent,
      },
    ];

    if (permissions.canViewControlPanel) {
      return allTabs; // Users with control panel access see all tabs
    } else {
      // Users without control panel access only see Profile tab
      return allTabs.filter((tab) => tab.id === "profile");
    }
  }, [permissions.canViewControlPanel, settings, updateSetting]);

  // Update active tab if current tab is not available for user role
  useEffect(() => {
    if (tabs.length > 0 && !tabs.find((tab) => tab.id === activeTab)) {
      setActiveTab(tabs[0].id);
    }
  }, [tabs, activeTab]);

  return (
    <PageContainer>
      <PageHeader title="Settings" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
