import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import { Dish } from './models/dish.model';

@Injectable({ providedIn: 'root' })
export class Dishes {
  private supabase: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey);

  async getAll(): Promise<Dish[]> {
    const { data, error } = await this.supabase
      .from('dishes')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Error fetching dishes:', error);
      return [];
    }
    return data ?? [];
  }
}
