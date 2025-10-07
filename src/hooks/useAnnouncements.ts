import { useState, useCallback } from 'react';
import { Announcement } from '../types';
import { announcementsService } from '../services/announcements.service';
import { useAsync } from './useAsync';

interface UseAnnouncementsOptions {
  hotelId?: string;
  activeOnly?: boolean;
}

export const useAnnouncements = (options: UseAnnouncementsOptions = {}) => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fetchAnnouncements = useCallback(async () => {
    if (options.activeOnly) {
      return await announcementsService.getActive();
    }
    if (options.hotelId) {
      return await announcementsService.getByHotelId(options.hotelId);
    }
    return await announcementsService.getAll();
  }, [options.hotelId, options.activeOnly, refreshTrigger]);

  const { data, loading, error, refetch } = useAsync<Announcement[]>(
    fetchAnnouncements,
    [options.hotelId, options.activeOnly, refreshTrigger]
  );

  const refresh = useCallback(() => {
    setRefreshTrigger((prev) => prev + 1);
  }, []);

  const createAnnouncement = useCallback(
    async (announcement: Partial<Announcement>) => {
      try {
        const result = await announcementsService.create(announcement);
        refresh();
        return result;
      } catch (err) {
        throw err;
      }
    },
    [refresh]
  );

  const updateAnnouncement = useCallback(
    async (id: string, announcement: Partial<Announcement>) => {
      try {
        const result = await announcementsService.update(id, announcement);
        refresh();
        return result;
      } catch (err) {
        throw err;
      }
    },
    [refresh]
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => {
      try {
        await announcementsService.delete(id);
        refresh();
      } catch (err) {
        throw err;
      }
    },
    [refresh]
  );

  const toggleActive = useCallback(
    async (id: string, isActive: boolean) => {
      try {
        const result = await announcementsService.toggleActive(id, isActive);
        refresh();
        return result;
      } catch (err) {
        throw err;
      }
    },
    [refresh]
  );

  const searchAnnouncements = useCallback(async (query: string) => {
    if (!query.trim()) {
      return data || [];
    }
    try {
      return await announcementsService.search(query);
    } catch (err) {
      throw err;
    }
  }, [data]);

  return {
    announcements: data || [],
    loading,
    error,
    refresh,
    refetch,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    toggleActive,
    searchAnnouncements,
  };
};
