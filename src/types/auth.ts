// Authentication Types
// Type definitions for authentication, user management, and login forms

/**
 * User roles in the system
 */
export type UserRole = "hotel_admin" | "hotel_staff" | "elvira_admin" | "guest";

/**
 * User profile from database
 */
export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  hotel_id?: string;
  full_name: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
  active: boolean;
}

/**
 * Authentication session state
 */
export interface AuthSession {
  user: UserProfile;
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
}

/**
 * Employee login form data
 */
export interface EmployeeLoginForm extends Record<string, unknown> {
  email: string;
  password: string;
}

/**
 * Guest access form data
 */
export interface GuestAccessForm extends Record<string, unknown> {
  roomNumber: string;
  verificationCode: string;
}

/**
 * Authentication state
 */
export interface AuthState {
  session: AuthSession | null;
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

/**
 * Login result from authentication service
 */
export interface LoginResult {
  success: boolean;
  user?: UserProfile;
  session?: AuthSession;
  error?: string;
}

/**
 * Guest verification result
 */
export interface GuestVerificationResult {
  success: boolean;
  guestInfo?: {
    roomNumber: string;
    guestName: string;
    checkInDate: string;
    checkOutDate: string;
  };
  error?: string;
}

/**
 * Authentication service interface
 */
export interface AuthService {
  login: (credentials: EmployeeLoginForm) => Promise<LoginResult>;
  logout: () => Promise<void>;
  getCurrentSession: () => Promise<AuthSession | null>;
  refreshSession: () => Promise<AuthSession | null>;
  verifyGuest: (
    credentials: GuestAccessForm
  ) => Promise<GuestVerificationResult>;
}
