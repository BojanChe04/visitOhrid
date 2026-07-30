import { Component, OnInit, signal, computed } from '@angular/core';
import { Listings, Listing } from '../../../core/listings/listings';
import { LinkifyPipe } from '../../../shared/pipes/linkify-pipe';



@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [LinkifyPipe],
  templateUrl: './events-list.html',
  styleUrl: './events-list.css',
})
export class EventsList implements OnInit {
  allEvents = signal<Listing[]>([]);
  loading = signal(true);
  error = signal('');
  activeFilter = signal<'local' | 'festival'>('local');

  filteredEvents = computed(() =>
    this.allEvents().filter(e => e.event_type === this.activeFilter())
  );

  constructor(private listingsService: Listings) {}

  async ngOnInit() {
    try {
      const [local, festival] = await Promise.all([
        this.listingsService.getEvents('local'),
        this.listingsService.getEvents('festival')
      ]);
      this.allEvents.set([...local, ...festival]);
    } catch (err) {
      this.error.set('Failed to load events.');
    } finally {
      this.loading.set(false);
    }
  }

  setFilter(filter: 'local' | 'festival') {
    this.activeFilter.set(filter);
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
}
