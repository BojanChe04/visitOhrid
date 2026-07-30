import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Listings, Listing } from '../../../core/listings/listings';

@Component({
  selector: 'app-landmark-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landmark-detail.html',
  styleUrl: './landmark-detail.css',
})
export class LandmarkDetail implements OnInit {
  landmark: Listing | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private listingsService: Listings
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'No landmark id provided.';
      this.loading = false;
      return;
    }

    try {
      this.landmark = await this.listingsService.getById(id);
    } catch (err) {
      this.error = 'Failed to load landmark.';
      console.error(err);
    } finally {
      this.loading = false;
    }
  }
}
