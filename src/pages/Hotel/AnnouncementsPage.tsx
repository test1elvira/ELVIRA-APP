import { useState, useMemo } from 'react';
import { Plus, Grid3x3, List, Megaphone, ToggleLeft, ToggleRight } from 'lucide-react';
import {
  PageContainer,
  PageHeader,
  SearchInput,
  FilterButton,
  IconButton,
  Button,
  ActionBar,
  ActionBarSection,
  TableView,
  GridView,
  EmptyState,
  FormModal,
  ConfirmationModal,
} from '../../components/common';
import {
  useAnnouncements,
  usePagination,
  useSorting,
  useModal,
} from '../../hooks';
import { Announcement } from '../../types';
import { Column, TableRow, GridItem, GridColumn } from '../../types/table';
import { formatDate } from '../../utils';

type FilterType = 'all' | 'active' | 'inactive';

export const AnnouncementsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterActive, setFilterActive] = useState(false);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [announcementToDelete, setAnnouncementToDelete] = useState<string | null>(null);

  const createModal = useModal();
  const editModal = useModal();
  const deleteModal = useModal();

  const {
    announcements,
    loading,
    error,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    toggleActive,
  } = useAnnouncements();

  const { sortedData, sortConfig, handleSort } = useSorting(announcements, {
    key: 'created_at',
    direction: 'desc',
  });

  const filteredData = useMemo(() => {
    let filtered = sortedData;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (announcement) =>
          announcement.title.toLowerCase().includes(query) ||
          announcement.description.toLowerCase().includes(query)
      );
    }

    if (filterType === 'active') {
      filtered = filtered.filter((announcement) => announcement.is_active);
    } else if (filterType === 'inactive') {
      filtered = filtered.filter((announcement) => !announcement.is_active);
    }

    return filtered;
  }, [sortedData, searchQuery, filterType]);

  const {
    currentPage,
    pageSize,
    totalPages,
    paginatedData,
    handlePageChange,
    handlePageSizeChange,
  } = usePagination(filteredData, 10);

  const tableColumns: Column<Announcement>[] = [
    {
      key: 'title',
      header: 'Title',
      sortable: true,
      width: '25%',
      render: (value) => (
        <div className="font-medium text-gray-900">{value}</div>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      width: '35%',
      render: (value) => (
        <div className="text-gray-600 line-clamp-2">{value}</div>
      ),
    },
    {
      key: 'is_active',
      header: 'Status',
      sortable: true,
      width: '15%',
      render: (value, item) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleStatus(item.id, !value);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors hover:opacity-80"
          style={{
            backgroundColor: value ? '#dcfce7' : '#fee2e2',
            color: value ? '#166534' : '#991b1b',
          }}
        >
          {value ? (
            <>
              <ToggleRight size={14} />
              Active
            </>
          ) : (
            <>
              <ToggleLeft size={14} />
              Inactive
            </>
          )}
        </button>
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      sortable: true,
      width: '15%',
      render: (value) => (
        <div className="text-gray-600 text-sm">{formatDate(value)}</div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '10%',
      render: (_, item) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditClick(item);
            }}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(item.id);
            }}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  const gridColumns: GridColumn[] = [
    { key: 'title', label: 'Title' },
    { key: 'description', label: 'Description' },
    { key: 'is_active', label: 'Status' },
    { key: 'created_at', label: 'Created' },
  ];

  const tableRows: TableRow<Announcement>[] = paginatedData.map((announcement) => ({
    id: announcement.id,
    data: announcement,
  }));

  const gridItems: GridItem<Announcement>[] = paginatedData.map((announcement) => ({
    id: announcement.id,
    data: announcement,
  }));

  const handleToggleStatus = async (id: string, isActive: boolean) => {
    try {
      await toggleActive(id, isActive);
    } catch (err) {
      console.error('Failed to toggle announcement status:', err);
    }
  };

  const handleEditClick = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    editModal.open();
  };

  const handleDeleteClick = (id: string) => {
    setAnnouncementToDelete(id);
    deleteModal.open();
  };

  const handleCreate = async (formData: Record<string, any>) => {
    try {
      await createAnnouncement({
        title: formData.title,
        description: formData.description,
        hotel_id: formData.hotel_id || 'default-hotel-id',
        is_active: formData.is_active ?? true,
        created_by: 'current-user-id',
      });
      createModal.close();
    } catch (err) {
      console.error('Failed to create announcement:', err);
    }
  };

  const handleUpdate = async (formData: Record<string, any>) => {
    if (!selectedAnnouncement) return;
    try {
      await updateAnnouncement(selectedAnnouncement.id, {
        title: formData.title,
        description: formData.description,
        is_active: formData.is_active,
      });
      editModal.close();
      setSelectedAnnouncement(null);
    } catch (err) {
      console.error('Failed to update announcement:', err);
    }
  };

  const handleDelete = async () => {
    if (!announcementToDelete) return;
    try {
      await deleteAnnouncement(announcementToDelete);
      deleteModal.close();
      setAnnouncementToDelete(null);
    } catch (err) {
      console.error('Failed to delete announcement:', err);
    }
  };

  const formFields = [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      required: true,
      placeholder: 'Enter announcement title',
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      required: true,
      placeholder: 'Enter announcement description',
    },
    {
      name: 'is_active',
      label: 'Active',
      type: 'checkbox',
      defaultValue: true,
    },
  ];

  const renderGridCard = (item: GridItem<Announcement>) => {
    const announcement = item.data;
    return (
      <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 flex-1">
            {announcement.title}
          </h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleToggleStatus(announcement.id, !announcement.is_active);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors hover:opacity-80"
            style={{
              backgroundColor: announcement.is_active ? '#dcfce7' : '#fee2e2',
              color: announcement.is_active ? '#166534' : '#991b1b',
            }}
          >
            {announcement.is_active ? (
              <>
                <ToggleRight size={12} />
                Active
              </>
            ) : (
              <>
                <ToggleLeft size={12} />
                Inactive
              </>
            )}
          </button>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {announcement.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {formatDate(announcement.created_at)}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => handleEditClick(announcement)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => handleDeleteClick(announcement.id)}
              className="text-red-600 hover:text-red-700 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (error) {
    return (
      <PageContainer>
        <PageHeader title="Announcements" />
        <div className="mt-6 text-center text-red-600">
          Failed to load announcements. Please try again later.
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Announcements"
        toolbar={
          <ActionBar>
            <ActionBarSection align="left">
              <SearchInput
                placeholder="Search announcements..."
                value={searchQuery}
                onSearchChange={setSearchQuery}
                className="w-80"
              />
              <FilterButton
                active={filterActive}
                onClick={() => setFilterActive(!filterActive)}
                title="Filter announcements"
              />
              {filterActive && (
                <div className="flex gap-2 ml-2">
                  <button
                    onClick={() => setFilterType('all')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filterType === 'all'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterType('active')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filterType === 'active'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setFilterType('inactive')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filterType === 'inactive'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Inactive
                  </button>
                </div>
              )}
            </ActionBarSection>

            <ActionBarSection align="right">
              <IconButton
                icon={Grid3x3}
                variant={viewMode === 'grid' ? 'solid' : 'default'}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              />
              <IconButton
                icon={List}
                variant={viewMode === 'list' ? 'solid' : 'default'}
                onClick={() => setViewMode('list')}
                title="List view"
              />
              <Button variant="dark" leftIcon={Plus} onClick={createModal.open}>
                ADD ANNOUNCEMENT
              </Button>
            </ActionBarSection>
          </ActionBar>
        }
      />

      <div className="mt-6">
        {loading ? (
          viewMode === 'list' ? (
            <TableView
              columns={tableColumns}
              rows={[]}
              loading={true}
              sortable
              sortConfig={sortConfig}
              onSortChange={handleSort}
            />
          ) : (
            <GridView
              items={[]}
              columns={gridColumns}
              loading={true}
              gridCols={3}
            />
          )
        ) : filteredData.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            message={
              searchQuery || filterType !== 'all'
                ? 'No announcements found matching your filters'
                : 'No announcements yet. Create your first announcement to get started.'
            }
            action={{
              label: 'Create Announcement',
              onClick: createModal.open,
            }}
          />
        ) : viewMode === 'list' ? (
          <TableView
            columns={tableColumns}
            rows={tableRows}
            sortable
            sortConfig={sortConfig}
            onSortChange={handleSort}
            pagination={{
              currentPage,
              totalPages,
              pageSize,
              totalItems: filteredData.length,
              onPageChange: handlePageChange,
              onPageSizeChange: handlePageSizeChange,
            }}
          />
        ) : (
          <GridView
            items={gridItems}
            columns={gridColumns}
            renderCard={renderGridCard}
            gridCols={3}
            pagination={{
              currentPage,
              totalPages,
              pageSize,
              totalItems: filteredData.length,
              onPageChange: handlePageChange,
              onPageSizeChange: handlePageSizeChange,
            }}
          />
        )}
      </div>

      <FormModal
        isOpen={createModal.isOpen}
        onClose={createModal.close}
        title="Create Announcement"
        fields={formFields}
        onSubmit={handleCreate}
      />

      <FormModal
        isOpen={editModal.isOpen}
        onClose={() => {
          editModal.close();
          setSelectedAnnouncement(null);
        }}
        title="Edit Announcement"
        fields={formFields}
        initialValues={selectedAnnouncement || undefined}
        onSubmit={handleUpdate}
      />

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => {
          deleteModal.close();
          setAnnouncementToDelete(null);
        }}
        onConfirm={handleDelete}
        title="Delete Announcement"
        message="Are you sure you want to delete this announcement? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />
    </PageContainer>
  );
};
