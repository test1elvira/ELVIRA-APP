import React from "react";
import { Plus, Grid3x3, List, LucideIcon } from "lucide-react";
import {
  SearchInput,
  FilterButton,
  IconButton,
  Button,
  ActionBar,
  ActionBarSection,
} from "./";
import { TableState } from "../../hooks/useTableState";

interface TableToolbarProps {
  tableState: TableState;
  searchPlaceholder: string;
  filterTitle: string;
  addButtonLabel: string;
  addButtonIcon?: LucideIcon;
  onAddClick?: () => void;
}

export const TableToolbar: React.FC<TableToolbarProps> = ({
  tableState,
  searchPlaceholder,
  filterTitle,
  addButtonLabel,
  addButtonIcon = Plus,
  onAddClick = () => console.log(`Add ${addButtonLabel}`),
}) => {
  const {
    searchQuery,
    setSearchQuery,
    filterActive,
    setFilterActive,
    viewMode,
    setViewMode,
  } = tableState;

  return (
    <ActionBar>
      <ActionBarSection align="left">
        <SearchInput
          placeholder={searchPlaceholder}
          value={searchQuery}
          onSearchChange={setSearchQuery}
          className="w-80"
        />
        <FilterButton
          active={filterActive}
          onClick={() => setFilterActive(!filterActive)}
          title={filterTitle}
        />
      </ActionBarSection>
      <ActionBarSection align="right">
        <IconButton
          icon={Grid3x3}
          variant={viewMode === "grid" ? "solid" : "default"}
          onClick={() => setViewMode("grid")}
          title="Grid view"
        />
        <IconButton
          icon={List}
          variant={viewMode === "list" ? "solid" : "default"}
          onClick={() => setViewMode("list")}
          title="List view"
        />
        <Button variant="dark" leftIcon={addButtonIcon} onClick={onAddClick}>
          {addButtonLabel}
        </Button>
      </ActionBarSection>
    </ActionBar>
  );
};
