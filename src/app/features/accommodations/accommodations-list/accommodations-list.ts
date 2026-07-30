import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Accommodations } from '../accommodations';
import { AccommodationCard } from '../accommodation.model';

@Component({
  selector: 'app-accommodations-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './accommodations-list.html',
  styleUrl: './accommodations-list.css',
})
export class AccommodationsList implements OnInit {
  accommodations: AccommodationCard[] = [];
  loading = true;
  error: string | null = null;

  checkin = this.formatDate(this.addDays(new Date(), 7));
  checkout = this.formatDate(this.addDays(new Date(), 10));
  adults = 2;
  minPrice: number | null = null;
  maxPrice: number | null = null;

  constructor(
    private accommodationsService: Accommodations,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.runSearch();
  }

  async runSearch() {
    this.loading = true;
    this.error = null;
    try {
      this.accommodations = await this.accommodationsService.search({
        checkin: this.checkin,
        checkout: this.checkout,
        adults: this.adults,
        minPrice: this.minPrice,
        maxPrice: this.maxPrice
      });
    } catch (err) {
      this.error = 'We could not load the accommodations.';
      console.error(err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  resetFilters() {
    this.checkin = this.formatDate(this.addDays(new Date(), 7));
    this.checkout = this.formatDate(this.addDays(new Date(), 10));
    this.adults = 2;
    this.minPrice = null;
    this.maxPrice = null;
    this.runSearch();
  }

  private addDays(date: Date, days: number): Date {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
