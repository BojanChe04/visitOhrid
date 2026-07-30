import { Injectable } from '@angular/core';
import { Supabase } from '../supabase/supabase';

export interface Listing {
  id: string;
  category: 'accommodation' | 'restaurant' | 'activity' | 'landmark' | 'transport' | 'event';
  name: string;
  description: string | null;
  location: string | null;
  price_range: string | null;
  image_url: string | null;
  created_by: string | null;
  approved: boolean;
  created_at: string;
  event_type: 'festival' | 'local' | null;
  event_start: string | null;
  event_end: string | null;
  google_maps_url: string | null;
  booking_url: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class Listings  {
  constructor(private supabaseService: Supabase) {}

  async getByCategory(category: Listing['category']): Promise<Listing[]> {
    const { data, error } = await this.supabaseService.supabase
      .from('listings')
      .select('*')
      .eq('category', category)
      .eq('approved', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Listing[];
  }

  async getById(id: string): Promise<Listing> {
    const { data, error } = await this.supabaseService.supabase
      .from('listings')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as Listing;
  }

  async create(listing: Partial<Listing>): Promise<Listing> {
    const { data, error } = await this.supabaseService.supabase
      .from('listings')
      .insert(listing)
      .select()
      .single();

    if (error) throw error;
    return data as Listing;
  }
  async getEvents(eventType: 'festival' | 'local'): Promise<Listing[]> {
    const { data, error } = await this.supabaseService.supabase
      .from('listings')
      .select('*')
      .eq('category', 'event')
      .eq('event_type', eventType)
      .eq('approved', true)
      .order('event_start', { ascending: true });

    if (error) throw error;
    return data as Listing[];
  }
}
