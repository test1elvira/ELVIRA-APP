import { useState } from "react";

export interface TableState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterActive: boolean;
  setFilterActive: (active: boolean) => void;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
}

export const useTableState = (
  initialViewMode: "grid" | "list" = "list"
): TableState => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActive, setFilterActive] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">(initialViewMode);

  return {
    searchQuery,
    setSearchQuery,
    filterActive,
    setFilterActive,
    viewMode,
    setViewMode,
  };
};
