import { cn, calculateColSpan } from '../../utils';
import { Column, TableRow } from '../../types/table';
import { Pagination } from './Pagination';
import { TableHeader } from './table/TableHeader';
import { TableRowComponent } from './table/TableRowComponent';
import { TableLoadingSkeleton } from './table/TableLoadingSkeleton';

interface TableViewProps<T = any> {
  columns: Column<T>[];
  rows: TableRow<T>[];
  selectable?: boolean;
  selectedIds?: Set<string | number>;
  onSelectChange?: (id: string | number) => void;
  onSelectAll?: (ids: (string | number)[]) => void;
  expandable?: boolean;
  expandedIds?: Set<string | number>;
  onExpandChange?: (id: string | number) => void;
  editable?: boolean;
  editingId?: string | number | null;
  onStartEdit?: (id: string | number) => void;
  onSaveEdit?: (id: string | number, columnKey: string, value: any) => void;
  onCancelEdit?: () => void;
  sortable?: boolean;
  sortConfig?: { key: string; direction: 'asc' | 'desc' } | null;
  onSortChange?: (key: string) => void;
  pagination?: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
  };
  emptyMessage?: string;
  loading?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  className?: string;
  onRowClick?: (row: TableRow<T>) => void;
}

export const TableView = <T extends Record<string, any>>({
  columns,
  rows,
  selectable = false,
  selectedIds = new Set(),
  onSelectChange,
  onSelectAll,
  expandable = false,
  expandedIds = new Set(),
  onExpandChange,
  editable = false,
  editingId = null,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  sortable = false,
  sortConfig = null,
  onSortChange,
  pagination,
  emptyMessage = 'No data available',
  loading = false,
  striped = true,
  hoverable = true,
  className,
  onRowClick,
}: TableViewProps<T>) => {
  const allRowIds = rows.map((row) => row.id);
  const allSelected = rows.length > 0 && rows.every((row) => selectedIds.has(row.id));
  const someSelected = rows.some((row) => selectedIds.has(row.id)) && !allSelected;

  const handleSelectAll = () => {
    if (onSelectAll) {
      if (allSelected) {
        onSelectAll([]);
      } else {
        onSelectAll(allRowIds);
      }
    }
  };

  const handleRowSelect = (id: string | number, shiftKey: boolean) => {
    if (!onSelectChange) return;
    onSelectChange(id);
  };

  const colSpan = calculateColSpan({
    columnsLength: columns.length,
    selectable,
    expandable,
  });

  return (
    <div className={cn('flex flex-col bg-white rounded-xl shadow overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <TableHeader
            columns={columns}
            selectable={selectable}
            expandable={expandable}
            sortable={sortable}
            sortConfig={sortConfig}
            onSortChange={onSortChange}
            allSelected={allSelected}
            someSelected={someSelected}
            onSelectAll={handleSelectAll}
          />
          <tbody>
            {loading ? (
              <TableLoadingSkeleton
                columns={columns}
                selectable={selectable}
                expandable={expandable}
              />
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-12 text-center text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => (
                <TableRowComponent
                  key={row.id}
                  row={row}
                  rowIndex={rowIndex}
                  columns={columns}
                  selectable={selectable}
                  expandable={expandable}
                  editable={editable}
                  isSelected={selectedIds.has(row.id)}
                  isExpanded={expandedIds.has(row.id)}
                  isEditing={editingId === row.id}
                  striped={striped}
                  hoverable={hoverable}
                  onSelectChange={handleRowSelect}
                  onExpandChange={onExpandChange}
                  onStartEdit={onStartEdit}
                  onSaveEdit={onSaveEdit}
                  onCancelEdit={onCancelEdit}
                  onRowClick={onRowClick}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          pageSize={pagination.pageSize}
          totalItems={pagination.totalItems}
          onPageChange={pagination.onPageChange}
          onPageSizeChange={pagination.onPageSizeChange}
        />
      )}
    </div>
  );
};
