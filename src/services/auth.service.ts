// Authentication Service
// Supabase integration for employee authentication and guest verification

import { supabase } from "../lib/supabaseClient";
import {
  AuthService,
  EmployeeLoginForm,
  GuestAccessForm,
  LoginResult,
  GuestVerificationResult,
  AuthSession,
  UserProfile,
} from "../types/auth";

/**
 * Supabase Authentication Service
 * Handles employee login and guest verification
 */
class SupabaseAuthService implements AuthService {
  /**
   * Employee login with email and password
   */
  async login(credentials: EmployeeLoginForm): Promise<LoginResult> {
    try {
      // Authenticate with Supabase Auth
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: credentials.email,
          password: credentials.password,
        });

      if (authError || !authData.user) {
        return {
          success: false,
          error: authError?.message || "Authentication failed",
        };
      }

      // Get user profile from our profiles table
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

      if (profileError || !profile) {
        // Sign out if profile fetch fails
        await supabase.auth.signOut();
        return {
          success: false,
          error: "User profile not found",
        };
      }

      // Check if user is active
      if (!profile.active) {
        await supabase.auth.signOut();
        return {
          success: false,
          error: "Account is deactivated. Please contact your administrator.",
        };
      }

      // Update last login timestamp
      await supabase
        .from("profiles")
        .update({ last_login: new Date().toISOString() })
        .eq("id", profile.id);

      // Create session object
      const session: AuthSession = {
        user: profile as UserProfile,
        accessToken: authData.session.access_token,
        refreshToken: authData.session.refresh_token,
        expiresAt: new Date(authData.session.expires_at!).getTime(),
      };

      return {
        success: true,
        user: profile as UserProfile,
        session,
      };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      };
    }
  }

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error("Logout error:", error);
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  /**
   * Get current session if user is authenticated
   */
  async getCurrentSession(): Promise<AuthSession | null> {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error || !session?.user) {
        return null;
      }

      // Get user profile
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (profileError || !profile || !profile.active) {
        return null;
      }

      return {
        user: profile as UserProfile,
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        expiresAt: new Date(session.expires_at!).getTime(),
      };
    } catch (error) {
      console.error("Get session error:", error);
      return null;
    }
  }

  /**
   * Refresh the current session
   */
  async refreshSession(): Promise<AuthSession | null> {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.refreshSession();

      if (error || !session?.user) {
        return null;
      }

      // Get updated user profile
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (profileError || !profile || !profile.active) {
        return null;
      }

      return {
        user: profile as UserProfile,
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        expiresAt: new Date(session.expires_at!).getTime(),
      };
    } catch (error) {
      console.error("Refresh session error:", error);
      return null;
    }
  }

  /**
   * Verify guest access (placeholder implementation)
   * In a real implementation, this would check against hotel booking system
   */
  async verifyGuest(
    credentials: GuestAccessForm
  ): Promise<GuestVerificationResult> {
    try {
      // For now, this is a mock implementation
      // In production, you'd integrate with your hotel's booking system

      // Simulate verification delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock verification logic (replace with real implementation)
      const validRooms = ["101", "102", "201", "202", "301", "302"];
      const validCodes = ["1234", "5678", "9999"];

      if (!validRooms.includes(credentials.roomNumber)) {
        return {
          success: false,
          error: "Invalid room number",
        };
      }

      if (!validCodes.includes(credentials.verificationCode)) {
        return {
          success: false,
          error: "Invalid verification code",
        };
      }

      // Mock guest information
      return {
        success: true,
        guestInfo: {
          roomNumber: credentials.roomNumber,
          guestName: "John Doe",
          checkInDate: "2024-10-07",
          checkOutDate: "2024-10-14",
        },
      };
    } catch (error) {
      console.error("Guest verification error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Verification failed",
      };
    }
  }
}

// Export singleton instance
export const authService = new SupabaseAuthService();
