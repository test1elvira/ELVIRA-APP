// State Management Utilities
// Shared utilities for common state management patterns to reduce duplication

import { useCallback, useState } from "react";

/**
 * Common Set state management utilities
 * Used by hooks that manage collections (selection, expanded items, etc.)
 */
export interface SetStateActions<T> {
  has: (item: T) => boolean;
  add: (item: T) => void;
  remove: (item: T) => void;
  toggle: (item: T) => void;
  addAll: (items: T[]) => void;
  clear: () => void;
  size: number;
  items: Set<T>;
}

/**
 * Hook for managing Set state with common operations
 * Reduces duplication between useSelection, useExpanded, etc.
 */
export function useSetState<T>(initialItems: T[] = []): SetStateActions<T> {
  const [items, setItems] = useState<Set<T>>(new Set(initialItems));

  const has = useCallback((item: T) => items.has(item), [items]);

  const add = useCallback((item: T) => {
    setItems((prev) => new Set([...prev, item]));
  }, []);

  const remove = useCallback((item: T) => {
    setItems((prev) => {
      const next = new Set(prev);
      next.delete(item);
      return next;
    });
  }, []);

  const toggle = useCallback((item: T) => {
    setItems((prev) => {
      const next = new Set(prev);
      if (next.has(item)) {
        next.delete(item);
      } else {
        next.add(item);
      }
      return next;
    });
  }, []);

  const addAll = useCallback((newItems: T[]) => {
    setItems(new Set(newItems));
  }, []);

  const clear = useCallback(() => {
    setItems(new Set());
  }, []);

  return {
    has,
    add,
    remove,
    toggle,
    addAll,
    clear,
    size: items.size,
    items,
  };
}

/**
 * Common async state pattern used across multiple hooks
 */
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | string | null;
}

export interface AsyncStateActions<T> {
  setLoading: (loading: boolean) => void;
  setData: (data: T | null) => void;
  setError: (error: Error | string | null) => void;
  reset: () => void;
}

/**
 * Hook for managing async state with consistent patterns
 * Reduces duplication across useAsync, useRealtimeData, etc.
 */
export function useAsyncState<T>(
  initialData: T | null = null
): AsyncState<T> & AsyncStateActions<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: initialData,
    loading: false,
    error: null,
  });

  const setLoading = useCallback((loading: boolean) => {
    setState((prev) => ({ ...prev, loading }));
  }, []);

  const setData = useCallback((data: T | null) => {
    setState((prev) => ({ ...prev, data, loading: false, error: null }));
  }, []);

  const setError = useCallback((error: Error | string | null) => {
    setState((prev) => ({
      ...prev,
      error,
      loading: false,
      data: null,
    }));
  }, []);

  const reset = useCallback(() => {
    setState({
      data: initialData,
      loading: false,
      error: null,
    });
  }, [initialData]);

  return {
    ...state,
    setLoading,
    setData,
    setError,
    reset,
  };
}

/**
 * Validation utilities for form state management
 */
export interface ValidationResult<T> {
  isValid: boolean;
  errors: Partial<Record<keyof T, string>>;
}

/**
 * Common validation patterns for forms
 */
export function validateRequired<T extends Record<string, unknown>>(
  values: T,
  requiredFields: (keyof T)[]
): ValidationResult<T> {
  const errors: Partial<Record<keyof T, string>> = {};

  requiredFields.forEach((field) => {
    if (
      !values[field] ||
      (typeof values[field] === "string" && values[field].trim() === "")
    ) {
      errors[field] = `${String(field)} is required`;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Email validation utility
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Range selection utility for lists
 */
export function getItemsInRange<T>(
  items: T[],
  startItem: T,
  endItem: T,
  getId: (item: T) => string | number = (item) => String(item)
): T[] {
  const startIndex = items.findIndex(
    (item) => getId(item) === getId(startItem)
  );
  const endIndex = items.findIndex((item) => getId(item) === getId(endItem));

  if (startIndex === -1 || endIndex === -1) return [];

  const rangeStart = Math.min(startIndex, endIndex);
  const rangeEnd = Math.max(startIndex, endIndex);
  return items.slice(rangeStart, rangeEnd + 1);
}
