// Context Utilities
// Shared utilities for context pattern to reduce duplication

import React, { useContext } from "react";

/**
 * Factory function to create context hooks with consistent validation
 * Eliminates duplication of context validation logic
 */
export function createContextHook<T>(
  context: React.Context<T | undefined>,
  hookName: string
) {
  return function useContextHook(): T {
    const contextValue = useContext(context);
    if (contextValue === undefined) {
      throw new Error(`${hookName} must be used within its Provider`);
    }
    return contextValue;
  };
}

/**
 * Type-safe context creation helper
 */
export function createContext<T>() {
  return React.createContext<T | undefined>(undefined);
}
