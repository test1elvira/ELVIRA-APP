import { useState, useEffect, useMemo } from "react";
import { Users, CheckSquare, Calendar, UserX } from "lucide-react";
import {
  PageContainer,
  PageHeader,
  Tabs,
  TableContent,
  type Tab,
} from "../../components/common";
import { useRoleBasedAccess, useTableState } from "../../hooks";

export const HotelStaffPage = () => {
  const [activeTab, setActiveTab] = useState("staff-management");
  const tableState = useTableState();
  const { permissions } = useRoleBasedAccess();

  // Filter tabs based on user permissions
  const tabs: Tab[] = useMemo(() => {
    const staffManagementContent = (
      <TableContent
        tableState={tableState}
        icon={Users}
        title="Staff Management"
        description="Manage your hotel staff members, roles, and departments."
        searchPlaceholder="Search staff..."
        filterTitle="Filter staff"
        addButtonLabel="ADD STAFF"
      />
    );

    const taskAssignmentContent = (
      <TableContent
        tableState={tableState}
        icon={CheckSquare}
        title="Task Management"
        description="Assign and track management tasks for staff members."
        searchPlaceholder="Search tasks..."
        filterTitle="Filter tasks"
        addButtonLabel="ADD TASK"
      />
    );

    const scheduleContent = (
      <TableContent
        tableState={tableState}
        icon={Calendar}
        title="Schedule"
        description="Manage staff schedules and shifts."
        searchPlaceholder="Search schedules..."
        filterTitle="Filter schedules"
        addButtonLabel="ADD SCHEDULE"
      />
    );

    const absenceContent = (
      <TableContent
        tableState={tableState}
        icon={UserX}
        title="Absence"
        description="Track staff absences and time off requests."
        searchPlaceholder="Search absences..."
        filterTitle="Filter absences"
        addButtonLabel="ADD ABSENCE"
      />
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
  }, [permissions, tableState]);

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
