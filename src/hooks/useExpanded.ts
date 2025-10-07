import { useCallback } from "react";
import { useSetState } from "../utils/stateUtils";

export interface UseExpandedReturn {
  expandedIds: Set<string | number>;
  isExpanded: (id: string | number) => boolean;
  toggleExpanded: (id: string | number) => void;
  expandAll: (ids: (string | number)[]) => void;
  collapseAll: () => void;
}

export const useExpanded = (
  initialExpanded: (string | number)[] = [],
  singleExpand: boolean = false
): UseExpandedReturn => {
  const setState = useSetState(initialExpanded);

  const isExpanded = setState.has;

  const toggleExpanded = useCallback(
    (id: string | number) => {
      if (setState.has(id)) {
        setState.remove(id);
      } else {
        if (singleExpand) {
          setState.clear();
          setState.add(id);
        } else {
          setState.add(id);
        }
      }
    },
    [setState, singleExpand]
  );

  const expandAll = useCallback(
    (ids: (string | number)[]) => {
      if (singleExpand) return;
      setState.addAll(ids);
    },
    [setState, singleExpand]
  );

  const collapseAll = useCallback(() => {
    setState.clear();
  }, [setState]);

  return {
    expandedIds: setState.items,
    isExpanded,
    toggleExpanded,
    expandAll,
    collapseAll,
  };
};
