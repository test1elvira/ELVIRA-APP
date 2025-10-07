export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface Announcement extends BaseEntity {
  hotel_id: string;
  title: string;
  description: string;
  is_active: boolean;
  created_by: string;
}

export * from './table';
