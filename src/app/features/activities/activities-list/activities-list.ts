import { Component, OnInit, signal } from '@angular/core';
import { Listings, Listing } from '../../../core/listings/listings';

function extractBookingUrl(description: string | null): string | null {
  if (!description) return null;
  const match = description.match(/(https?:\/\/[^\s]+)/);
  return match ? match[0] : null;
}

function stripBookingLine(description: string | null): string {
  if (!description) return '';
  return description.replace(/Book now:\s*https?:\/\/[^\s]+/i, '').trim();
}

interface ActivityCard extends Listing {
  bookingUrl: string | null;
  cleanDescription: string;
}

@Component({
  selector: 'app-activities-list',
  standalone: true,
  imports: [],
  templateUrl: './activities-list.html',
  styleUrl: './activities-list.css',
})
export class ActivitiesList implements OnInit {
  activities = signal<ActivityCard[]>([]);
  loading = signal(true);
  error = signal('');

  constructor(private listingsService: Listings) {}

  async ngOnInit() {
    try {
      const data = await this.listingsService.getByCategory('activity');
      const enriched: ActivityCard[] = data.map(a => ({
        ...a,
        bookingUrl: extractBookingUrl(a.description),
        cleanDescription: stripBookingLine(a.description)
      }));
      this.activities.set(enriched);
    } catch (err) {
      this.error.set('Failed to load activities.');
    } finally {
      this.loading.set(false);
    }
  }
}
