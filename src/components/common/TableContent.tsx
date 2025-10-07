import React from "react";
import { LucideIcon } from "lucide-react";
import { EmptyState } from "./EmptyState";
import { TableToolbar } from "./TableToolbar";
import { TableState } from "../../hooks/useTableState";

interface TableContentProps {
  tableState: TableState;
  icon: LucideIcon;
  title: string;
  description: string;
  searchPlaceholder: string;
  filterTitle: string;
  addButtonLabel: string;
  addButtonIcon?: LucideIcon;
  onAddClick?: () => void;
}

export const TableContent: React.FC<TableContentProps> = ({
  tableState,
  icon,
  title,
  description,
  searchPlaceholder,
  filterTitle,
  addButtonLabel,
  addButtonIcon,
  onAddClick,
}) => {
  return (
    <div>
      <TableToolbar
        tableState={tableState}
        searchPlaceholder={searchPlaceholder}
        filterTitle={filterTitle}
        addButtonLabel={addButtonLabel}
        addButtonIcon={addButtonIcon}
        onAddClick={onAddClick}
      />
      <div className="mt-6">
        <EmptyState icon={icon} title={title} description={description} />
      </div>
    </div>
  );
};
