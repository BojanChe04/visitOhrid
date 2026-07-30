import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Hotel, AccommodationCard, AccommodationSearchParams } from './accommodation.model';

const WHITELABEL_DOMAIN = 'bojana-kostoska-jv6tc.nuitee.link';

@Injectable({ providedIn: 'root' })
export class Accommodations {
  private baseUrl = 'https://api.liteapi.travel/v3.0';
  private headers = new HttpHeaders({
    'X-API-Key': environment.liteApiKey,
    'Content-Type': 'application/json'
  });

  constructor(private http: HttpClient) {}

  async search(params: AccommodationSearchParams): Promise<AccommodationCard[]> {
    const hotels = await this.getHotels();
    if (hotels.length === 0) return [];

    const hotelIds = hotels.map(h => h.id).slice(0, 20);
    const rates = await this.getRates(hotelIds, params);

    // hotelId -> cheapest offer for that hotel
    const rateByHotelId = new Map<string, { amount: number; currency: string; maxOccupancy: number | null }>();
    for (const entry of rates) {
      const offers = entry.roomTypes || [];
      if (offers.length === 0) continue;

      const cheapest = offers.reduce((min: any, offer: any) =>
          offer.offerRetailRate?.amount < (min.offerRetailRate?.amount ?? Infinity) ? offer : min
        , offers[0]);

      rateByHotelId.set(entry.hotelId, {
        amount: cheapest.offerRetailRate?.amount ?? null,
        currency: cheapest.offerRetailRate?.currency ?? 'EUR',
        maxOccupancy: cheapest.rates?.[0]?.maxOccupancy ?? null
      });
    }

    let cards: AccommodationCard[] = hotels.map(hotel => {
      const rate = rateByHotelId.get(hotel.id);
      return {
        id: hotel.id,
        name: hotel.name,
        imageUrl: hotel.main_photo || hotel.thumbnail || 'https://placehold.co/400x300?text=No+Image',
        location: hotel.address || hotel.city || 'Ohrid',
        price: rate?.amount ?? null,
        currency: rate?.currency ?? 'EUR',
        maxOccupancy: rate?.maxOccupancy ?? null,
        available: !!rate,
        bookingUrl: this.buildBookingUrl(hotel.id, params)
      };
    });

    // Filter by price range (only applies to hotels that have a price)
    if (params.minPrice != null) {
      cards = cards.filter(c => c.price === null || c.price >= params.minPrice!);
    }
    if (params.maxPrice != null) {
      cards = cards.filter(c => c.price === null || c.price <= params.maxPrice!);
    }

    // Show available hotels first
    cards.sort((a, b) => Number(b.available) - Number(a.available));

    return cards;
  }

  private async getHotels(): Promise<Hotel[]> {
    const url = `${this.baseUrl}/data/hotels?countryCode=MK&cityName=Ohrid`;
    try {
      const res: any = await firstValueFrom(this.http.get(url, { headers: this.headers }));
      return res.data ?? [];
    } catch (err) {
      console.error('Error fetching hotels:', err);
      return [];
    }
  }

  private async getRates(hotelIds: string[], params: AccommodationSearchParams): Promise<any[]> {
    const url = `${this.baseUrl}/hotels/rates`;
    const body = {
      hotelIds,
      occupancies: [{ adults: params.adults }],
      currency: 'EUR',
      guestNationality: 'MK',
      checkin: params.checkin,
      checkout: params.checkout,
      roomMapping: false,
      maxRatesPerHotel: 1
    };
    try {
      const res: any = await firstValueFrom(this.http.post(url, body, { headers: this.headers }));
      return res.data ?? [];
    } catch (err) {
      console.error('Error fetching rates:', err);
      return [];
    }
  }

  private buildBookingUrl(hotelId: string, params: AccommodationSearchParams): string {
    const occupancies = encodeURIComponent(
      btoa(JSON.stringify([{ adults: params.adults, children: [] }]))
    );
    return `https://${WHITELABEL_DOMAIN}/hotels/${hotelId}?checkin=${params.checkin}&checkout=${params.checkout}&occupancies=${occupancies}`;
  }
}
