import { useState } from "react";
import { ElviraDashboard } from "./pages/Elvira/ElviraDashboard";
import { HotelDashboard } from "./pages/Hotel/HotelDashboard";
import { ThirdPartyDashboard } from "./pages/ThirdParty/ThirdPartyDashboard";
import { LoginRouter } from "./components/LoginRouter";
import { DashboardType } from "./constants";
import { useAuth } from "./hooks/useAuth";
import { GuestVerificationResult } from "./types/auth";

type AppState = "login" | "employee-dashboard" | "guest-dashboard";

function App() {
  const { isAuthenticated, user, loading } = useAuth();
  const [appState, setAppState] = useState<AppState>("login");
  const [guestInfo, setGuestInfo] = useState<
    GuestVerificationResult["guestInfo"] | null
  >(null);
  const [activeDashboard] = useState<DashboardType>(DashboardType.HOTEL);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
          <span className="text-gray-600">Loading...</span>
        </div>
      </div>
    );
  }

  // Handle authentication state
  const handleEmployeeLoginSuccess = () => {
    setAppState("employee-dashboard");
  };

  const handleGuestAccessGranted = (
    guest: GuestVerificationResult["guestInfo"]
  ) => {
    setGuestInfo(guest);
    setAppState("guest-dashboard");
  };

  // Show login screens if not authenticated
  if (!isAuthenticated && appState === "login") {
    return (
      <LoginRouter
        onEmployeeLoginSuccess={handleEmployeeLoginSuccess}
        onGuestAccessGranted={handleGuestAccessGranted}
      />
    );
  }

  // Show employee dashboard for authenticated users
  if (isAuthenticated && user && appState === "employee-dashboard") {
    const renderDashboard = () => {
      switch (activeDashboard) {
        case DashboardType.ELVIRA:
          return <ElviraDashboard />;
        case DashboardType.HOTEL:
          return <HotelDashboard />;
        case DashboardType.THIRD_PARTY:
          return <ThirdPartyDashboard />;
        default:
          return <HotelDashboard />;
      }
    };

    return renderDashboard();
  }

  // Show guest dashboard for verified guests
  if (appState === "guest-dashboard" && guestInfo) {
    // For now, show a simple guest dashboard
    // In a real implementation, you'd create proper guest components
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Welcome, Guest Services
            </h1>
            <div className="space-y-4">
              <p>
                <strong>Room Number:</strong> {guestInfo.roomNumber}
              </p>
              <p>
                <strong>Guest Name:</strong> {guestInfo.guestName}
              </p>
              <p>
                <strong>Check-in:</strong> {guestInfo.checkInDate}
              </p>
              <p>
                <strong>Check-out:</strong> {guestInfo.checkOutDate}
              </p>
            </div>
            <button
              onClick={() => setAppState("login")}
              className="mt-6 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Fallback to login
  return (
    <LoginRouter
      onEmployeeLoginSuccess={handleEmployeeLoginSuccess}
      onGuestAccessGranted={handleGuestAccessGranted}
    />
  );
}

export default App;
