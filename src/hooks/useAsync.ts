import { useEffect, useCallback } from "react";
import { useAsyncState } from "../utils/stateUtils";

export const useAsync = <T>(
  asyncFunction: () => Promise<T>,
  dependencies: unknown[] = []
) => {
  const asyncState = useAsyncState<T>();

  const execute = useCallback(async () => {
    asyncState.setLoading(true);
    try {
      const result = await asyncFunction();
      asyncState.setData(result);
    } catch (error) {
      asyncState.setError(error as Error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asyncFunction, asyncState, ...dependencies]);

  useEffect(() => {
    execute();
  }, [execute]);

  return {
    data: asyncState.data,
    loading: asyncState.loading,
    error: asyncState.error,
    refetch: execute,
  };
};
