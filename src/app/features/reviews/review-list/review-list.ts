import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reviews } from '../reviews';
import { Review } from '../review.model';
import { AuthService } from '../../../core/auth/auth-service';

@Component({
  selector: 'app-review-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './review-list.html',
  styleUrl: './review-list.css',
})
export class ReviewList implements OnInit {
  reviews: Review[] = [];
  loading = true;
  error: string | null = null;

  currentPage = 0;
  itemsPerPage = 6;

  constructor(
    private reviewsService: Reviews,
    public authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    try {
      this.reviews = await this.reviewsService.getAll();
    } catch (err) {
      this.error = 'We could not load the reviews.';
      console.error(err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  get totalPages(): number {
    return Math.ceil(this.reviews.length / this.itemsPerPage);
  }

  get paginatedReviews(): Review[] {
    const start = this.currentPage * this.itemsPerPage;
    return this.reviews.slice(start, start + this.itemsPerPage);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  stars(rating: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < rating);
  }


}
