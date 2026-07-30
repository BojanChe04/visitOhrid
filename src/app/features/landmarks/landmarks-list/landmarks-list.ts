import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Listings, Listing } from '../../../core/listings/listings';

@Component({
  selector: 'app-landmarks-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landmarks-list.html',
  styleUrl: './landmarks-list.css',
})
export class LandmarksList implements OnInit {
  landmarks: Listing[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private listingsService: Listings,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    try {
      this.landmarks = await this.listingsService.getByCategory('landmark');
    } catch (err) {
      this.error = 'Failed to load landmarks.';
      console.error(err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }
}
