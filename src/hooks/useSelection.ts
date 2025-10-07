import { useState, useCallback } from "react";
import { useSetState, getItemsInRange } from "../utils/stateUtils";

export interface UseSelectionReturn {
  selectedIds: Set<string | number>;
  isSelected: (id: string | number) => boolean;
  toggleSelect: (id: string | number) => void;
  selectAll: (ids: (string | number)[]) => void;
  clearSelection: () => void;
  selectRange: (
    startId: string | number,
    endId: string | number,
    allIds: (string | number)[]
  ) => void;
  handleShiftSelect: (id: string | number, allIds: (string | number)[]) => void;
}

export const useSelection = (
  initialSelected: (string | number)[] = []
): UseSelectionReturn => {
  const setState = useSetState(initialSelected);
  const [lastSelectedId, setLastSelectedId] = useState<string | number | null>(
    null
  );

  const isSelected = setState.has;

  const toggleSelect = useCallback(
    (id: string | number) => {
      setState.toggle(id);
      setLastSelectedId(id);
    },
    [setState]
  );

  const selectAll = useCallback(
    (ids: (string | number)[]) => {
      setState.addAll(ids);
    },
    [setState]
  );

  const clearSelection = useCallback(() => {
    setState.clear();
    setLastSelectedId(null);
  }, [setState]);

  const selectRange = useCallback(
    (
      startId: string | number,
      endId: string | number,
      allIds: (string | number)[]
    ) => {
      const rangeItems = getItemsInRange(allIds, startId, endId);
      rangeItems.forEach((id) => setState.add(id));
    },
    [setState]
  );

  const handleShiftSelect = useCallback(
    (id: string | number, allIds: (string | number)[]) => {
      if (lastSelectedId) {
        selectRange(lastSelectedId, id, allIds);
      } else {
        toggleSelect(id);
      }
    },
    [lastSelectedId, selectRange, toggleSelect]
  );

  return {
    selectedIds: setState.items,
    isSelected,
    toggleSelect,
    selectAll,
    clearSelection,
    selectRange,
    handleShiftSelect,
  };
};
