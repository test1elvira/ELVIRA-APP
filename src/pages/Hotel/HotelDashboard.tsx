import { useState } from "react";
import { GenericDashboardLayout } from "../../components/layout";
import { PageContainer, PageHeader, EmptyState } from "../../components/common";
import { BarChart3 } from "lucide-react";
import { HOTEL_NAVIGATION } from "../../constants";
import { ChatManagementPage } from "./ChatManagementPage";
import { GuestManagementPage } from "./GuestManagementPage";
import { EmergencyContactsPage } from "./EmergencyContactsPage";
import { QARecommendationsPage } from "./QARecommendationsPage";
import { AnnouncementsPage } from "./AnnouncementsPage";
import { ThirdPartyManagementPage } from "./ThirdPartyManagementPage";
import { HotelStaffPage } from "./HotelStaffPage";
import { AmenitiesPage } from "./AmenitiesPage";
import { HotelRestaurantPage } from "./HotelRestaurantPage";
import { HotelShopPage } from "./HotelShopPage";
import { HotelAISupport } from "./HotelAISupport";
import { SettingsPage } from "./SettingsPage";

export const HotelDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <PageContainer>
            <PageHeader title="Hotel Overview" />
            <EmptyState
              icon={BarChart3}
              title="Dashboard Overview"
              description="Welcome to your hotel management dashboard. Set up your dashboard to view key metrics, bookings, and performance data."
            />
          </PageContainer>
        );
      case "ai-support":
        return <HotelAISupport />;
      case "hotel-staff":
        return <HotelStaffPage />;
      case "chat-management":
        return <ChatManagementPage />;
      case "guest-management":
        return <GuestManagementPage />;
      case "amenities":
        return <AmenitiesPage />;
      case "hotel-restaurant":
        return <HotelRestaurantPage />;
      case "hotel-shop":
        return <HotelShopPage />;
      case "announcements":
        return <AnnouncementsPage />;
      case "qa-recommendations":
        return <QARecommendationsPage />;
      case "emergency-contacts":
        return <EmergencyContactsPage />;
      case "third-party-management":
        return <ThirdPartyManagementPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return (
          <PageContainer>
            <PageHeader title="Hotel Overview" />
          </PageContainer>
        );
    }
  };

  return (
    <GenericDashboardLayout
      title="Centro Hotel Mondial"
      subtitle="Hotel Admin"
      systemLabel="Hotel Management System"
      navigationItems={HOTEL_NAVIGATION}
      activeItem={activeSection}
      onNavigate={setActiveSection}
    >
      {renderContent()}
    </GenericDashboardLayout>
  );
};
