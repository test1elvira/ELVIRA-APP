// Authentication Context
// Global authentication state management using shared utilities

import React, { createContext, useEffect, useState } from "react";

import { authService } from "../services/auth.service";
import { AuthState, UserProfile, AuthSession } from "../types/auth";

/**
 * Auth Context Type
 */
export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

/**
 * Create the context
 */
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

/**
 * Auth Provider Component
 */
interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);

  // Initialize authentication state
  useEffect(() => {
    const initializeAuth = async () => {
      setLoading(true);
      setError(null);

      try {
        const currentSession = await authService.getCurrentSession();
        if (currentSession) {
          setSession(currentSession);
          setUser(currentSession.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
        setError(
          error instanceof Error
            ? error.message
            : "Authentication initialization failed"
        );
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []); // Empty dependency array - run only on mount

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      const result = await authService.login({ email, password });

      if (result.success && result.user && result.session) {
        setSession(result.session);
        setUser(result.user);
        return true;
      } else {
        setError(result.error || "Login failed");
        return false;
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await authService.logout();
      setSession(null);
      setUser(null);
      setError(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const refreshSession = async (): Promise<void> => {
    try {
      const newSession = await authService.refreshSession();
      if (newSession) {
        setSession(newSession);
        setUser(newSession.user);
      } else {
        setSession(null);
        setUser(null);
      }
    } catch (error) {
      console.error("Session refresh error:", error);
      setSession(null);
      setUser(null);
    }
  };

  const contextValue: AuthContextType = {
    session,
    user,
    loading,
    error,
    isAuthenticated: !!user && !!session,
    login,
    logout,
    refreshSession,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
