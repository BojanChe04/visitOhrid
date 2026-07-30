import { Injectable } from '@angular/core';
import { Supabase } from '../../core/supabase/supabase';
import { Review, NewReview } from './review.model';

@Injectable({ providedIn: 'root' })
export class Reviews {
  constructor(private supabaseService: Supabase) {}

  async getAll(): Promise<Review[]> {
    const { data, error } = await this.supabaseService.supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching reviews:', error);
      return [];
    }
    return data ?? [];
  }

  async create(review: NewReview): Promise<Review | null> {
    const { data, error } = await this.supabaseService.supabase
      .from('reviews')
      .insert(review)
      .select()
      .single();

    if (error) {
      console.error('Error creating review:', error);
      throw error;
    }
    return data;
  }

  async uploadImage(file: File, userId: string): Promise<string> {
    const ext = file.name.split('.').pop();
    const path = `${userId}/${Date.now()}.${ext}`;

    const { error: uploadError } = await this.supabaseService.supabase.storage
      .from('rewiews-images')
      .upload(path, file);

    if (uploadError) {
      console.error('Error uploading image:', uploadError);
      throw uploadError;
    }

    const { data } = this.supabaseService.supabase.storage
      .from('rewiews-images')
      .getPublicUrl(path);

    return data.publicUrl;
  }
}
