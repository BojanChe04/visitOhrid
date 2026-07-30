import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Restaurants } from '../restaurants';
import { Restaurant } from '../models/restaurant.model';

@Component({
  selector: 'app-restaurants-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './restaurants-list.html',
  styleUrl: './restaurants-list.css',
})
export class RestaurantsList implements OnInit {
  restaurants: Restaurant[] = [];
  filtered: Restaurant[] = [];
  loading = true;
  error: string | null = null;
  searchTerm = '';
  expandedIds = new Set<string>();

  constructor(
    private restaurantsService: Restaurants,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    try {
      this.restaurants = await this.restaurantsService.getAll();
      this.applyFilter();
    } catch (err) {
      this.error = 'We could not load the restaurants.';
      console.error(err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  applyFilter() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filtered = term
      ? this.restaurants.filter(r =>
        r.name.toLowerCase().includes(term) ||
        r.location.toLowerCase().includes(term)
      )
      : [...this.restaurants];
  }
  toggleExpand(id: string) {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
  }

  isExpanded(id: string): boolean {
    return this.expandedIds.has(id);
  }
}
