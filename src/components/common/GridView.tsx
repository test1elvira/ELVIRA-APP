import { ReactNode } from 'react';
import { cn } from '../../utils';
import { GridItem, GridColumn } from '../../types/table';
import { Pagination } from './Pagination';
import { GridLoadingSkeleton } from './grid/GridLoadingSkeleton';
import { DefaultGridCard } from './grid/DefaultGridCard';

interface GridViewProps<T = any> {
  items: GridItem<T>[];
  columns: GridColumn[];
  renderCard?: (item: GridItem<T>, index: number) => ReactNode;
  selectable?: boolean;
  selectedIds?: Set<string | number>;
  onSelectChange?: (id: string | number) => void;
  expandable?: boolean;
  expandedIds?: Set<string | number>;
  onExpandChange?: (id: string | number) => void;
  editable?: boolean;
  editingId?: string | number | null;
  onStartEdit?: (id: string | number) => void;
  onSaveEdit?: (id: string | number, columnKey: string, value: any) => void;
  onCancelEdit?: () => void;
  gridCols?: 1 | 2 | 3 | 4 | 5 | 6;
  gap?: 'sm' | 'md' | 'lg';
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
  className?: string;
  onCardClick?: (item: GridItem<T>) => void;
}

const GRID_COLS_MAP = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
};

const GAP_MAP = {
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
};

export const GridView = <T extends Record<string, any>>({
  items,
  columns,
  renderCard,
  selectable = false,
  selectedIds = new Set(),
  onSelectChange,
  expandable = false,
  expandedIds = new Set(),
  onExpandChange,
  editable = false,
  editingId = null,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  gridCols = 3,
  gap = 'md',
  pagination,
  emptyMessage = 'No items available',
  loading = false,
  className,
  onCardClick,
}: GridViewProps<T>) => {
  return (
    <div className={cn('flex flex-col', className)}>
      {loading ? (
        <div className={cn('grid', GRID_COLS_MAP[gridCols], GAP_MAP[gap])}>
          <GridLoadingSkeleton columns={columns} count={gridCols * 2} />
        </div>
      ) : items.length === 0 ? (
        <div className="flex items-center justify-center py-12 bg-white rounded-xl shadow">
          <p className="text-gray-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className={cn('grid', GRID_COLS_MAP[gridCols], GAP_MAP[gap])}>
          {items.map((item, index) =>
            renderCard ? (
              <div key={item.id}>{renderCard(item, index)}</div>
            ) : (
              <DefaultGridCard
                key={item.id}
                item={item}
                columns={columns}
                isSelected={selectedIds.has(item.id)}
                isExpanded={expandedIds.has(item.id)}
                isEditing={editingId === item.id}
                selectable={selectable}
                expandable={expandable}
                editable={editable}
                onSelectChange={onSelectChange}
                onExpandChange={onExpandChange}
                onStartEdit={onStartEdit}
                onSaveEdit={onSaveEdit}
                onCancelEdit={onCancelEdit}
                onCardClick={onCardClick}
              />
            )
          )}
        </div>
      )}

      {pagination && items.length > 0 && (
        <div className="mt-6">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
            onPageChange={pagination.onPageChange}
            onPageSizeChange={pagination.onPageSizeChange}
          />
        </div>
      )}
    </div>
  );
};
