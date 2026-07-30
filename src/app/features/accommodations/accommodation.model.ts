export interface HotelImage {
  url: string;
  caption?: string;
}

export interface Hotel {
  id: string;
  name: string;
  address?: string;
  city?: string;
  countryCode?: string;
  country?: string;
  main_photo?: string;
  thumbnail?: string;
  stars?: number;
  rating?: number;
  reviewCount?: number;
}
export interface AccommodationCard {
  id: string;
  name: string;
  imageUrl: string;
  location: string;
  price: number | null;
  currency: string;
  maxOccupancy: number | null;
  available: boolean;
  bookingUrl: string;
}

export interface AccommodationSearchParams {
  checkin: string;   // YYYY-MM-DD
  checkout: string;  // YYYY-MM-DD
  adults: number;
  minPrice?: number | null;
  maxPrice?: number | null;
}
