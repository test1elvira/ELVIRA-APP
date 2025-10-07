// Login Router Component
// Main component that handles navigation between employee and guest login screens

import { useState } from "react";
import { EmployeeLogin, GuestAccess } from "./auth";
import { GuestVerificationResult } from "../types/auth";

/**
 * Login screen types
 */
type LoginScreen = "employee" | "guest";

interface LoginRouterProps {
  onEmployeeLoginSuccess: () => void;
  onGuestAccessGranted: (
    guestInfo: GuestVerificationResult["guestInfo"]
  ) => void;
}

export const LoginRouter = ({
  onEmployeeLoginSuccess,
  onGuestAccessGranted,
}: LoginRouterProps) => {
  const [currentScreen, setCurrentScreen] = useState<LoginScreen>("employee");

  const handleSwitchToGuest = () => {
    setCurrentScreen("guest");
  };

  const handleBackToEmployee = () => {
    setCurrentScreen("employee");
  };

  const handleEmployeeLogin = () => {
    // The auth context already handles storing the user
    // Just notify that login was successful
    onEmployeeLoginSuccess();
  };

  const handleGuestAccess = (
    guestInfo: GuestVerificationResult["guestInfo"]
  ) => {
    onGuestAccessGranted(guestInfo);
  };

  return (
    <>
      {currentScreen === "employee" && (
        <EmployeeLogin
          onLoginSuccess={handleEmployeeLogin}
          onSwitchToGuest={handleSwitchToGuest}
        />
      )}

      {currentScreen === "guest" && (
        <GuestAccess
          onAccessGranted={handleGuestAccess}
          onBackToEmployee={handleBackToEmployee}
        />
      )}
    </>
  );
};
