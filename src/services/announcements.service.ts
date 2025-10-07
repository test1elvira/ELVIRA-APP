import { supabase } from '../lib/supabase';
import { BaseService } from './api.service';
import { Announcement } from '../types';

export class AnnouncementsService extends BaseService<Announcement> {
  constructor() {
    super('announcements');
  }

  async getActive() {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Announcement[];
  }

  async getByHotelId(hotelId: string) {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('hotel_id', hotelId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Announcement[];
  }

  async search(query: string) {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Announcement[];
  }

  async toggleActive(id: string, isActive: boolean) {
    const { data, error } = await supabase
      .from(this.tableName)
      .update({ is_active: isActive })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Announcement;
  }
}

export const announcementsService = new AnnouncementsService();
