import { useState, useEffect, useMemo } from "react";
import { Users, CheckSquare, Calendar, UserX } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  type Tab,
} from "../../components/common";
import { useRoleBasedAccess } from "../../hooks/useRoleBasedAccess";

export const HotelStaffPage = () => {
  const [activeTab, setActiveTab] = useState("staff-management");
  const { permissions } = useRoleBasedAccess();

  // Filter tabs based on user permissions
  const tabs: Tab[] = useMemo(() => {
    const staffManagementContent = (
      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <Users size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Staff Management
        </h3>
        <p className="text-gray-500">
          Manage your hotel staff members, roles, and departments.
        </p>
      </div>
    );

    const taskAssignmentContent = (
      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <CheckSquare size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Task Management
        </h3>
        <p className="text-gray-500">
          Assign and track management tasks for staff members.
        </p>
      </div>
    );

    const scheduleContent = (
      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <Calendar size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Schedule</h3>
        <p className="text-gray-500">Manage staff schedules and shifts.</p>
      </div>
    );

    const absenceContent = (
      <div className="mt-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <UserX size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Absence</h3>
        <p className="text-gray-500">
          Track staff absences and time off requests.
        </p>
      </div>
    );

    const allTabs = [
      {
        id: "staff-management",
        label: "Staff Management",
        icon: Users,
        content: staffManagementContent,
      },
      {
        id: "task-assignment",
        label: "Task Management",
        icon: CheckSquare,
        content: taskAssignmentContent,
      },
      {
        id: "schedule",
        label: "Schedule",
        icon: Calendar,
        content: scheduleContent,
      },
      { id: "absence", label: "Absence", icon: UserX, content: absenceContent },
    ];

    if (permissions.canViewAllStaffTabs) {
      return allTabs; // Users with full access see all tabs
    } else {
      // Filter tabs based on specific permissions
      return allTabs.filter((tab) => {
        switch (tab.id) {
          case "staff-management":
            return permissions.canViewAllStaffTabs; // Only admins
          case "task-assignment":
            return permissions.canViewTaskManagement;
          case "schedule":
            return permissions.canViewSchedule;
          case "absence":
            return permissions.canViewAbsence;
          default:
            return false;
        }
      });
    }
  }, [permissions]);

  // Update active tab if current tab is not available for user role
  useEffect(() => {
    if (tabs.length > 0 && !tabs.find((tab) => tab.id === activeTab)) {
      setActiveTab(tabs[0].id);
    }
  }, [tabs, activeTab]);

  return (
    <PageContainer>
      <PageHeader title="Hotel Staff" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </PageContainer>
  );
};
