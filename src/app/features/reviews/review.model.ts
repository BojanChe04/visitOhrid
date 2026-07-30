export interface Review {
  id: string;
  listing_id: string | null;
  user_id: string;
  user_name: string | null;
  rating: number;
  comment: string;
  image_url: string | null;
  created_at: string;
}

export interface NewReview {
  user_id: string;
  user_name: string | null;
  rating: number;
  comment: string;
  image_url: string | null;
}
