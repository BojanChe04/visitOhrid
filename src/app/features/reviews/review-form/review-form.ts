import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Reviews } from '../reviews';
import { AuthService } from '../../../core/auth/auth-service';

@Component({
  selector: 'app-review-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './review-form.html',
  styleUrl: './review-form.css',
})
export class ReviewForm {
  rating = 0;
  comment = '';
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  submitting = false;
  error: string | null = null;
  success = false;

  constructor(
    public authService: AuthService,
    private reviewsService: Reviews,
    private router: Router
  ) {}

  setRating(value: number) {
    this.rating = value;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.error = 'Please select a valid image file.';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.error = 'Image must be smaller than 5MB.';
      return;
    }

    this.error = null;
    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => (this.imagePreview = reader.result as string);
    reader.readAsDataURL(file);
  }

  removeImage() {
    this.selectedFile = null;
    this.imagePreview = null;
  }

  async submit() {
    this.error = null;

    if (this.rating === 0) {
      this.error = 'Please select a star rating.';
      return;
    }
    if (!this.comment.trim()) {
      this.error = 'Please write a comment.';
      return;
    }

    const currentUser = this.authService.user();
    if (!currentUser) {
      this.error = 'You must be logged in to submit a review.';
      return;
    }

    this.submitting = true;
    try {
      let imageUrl: string | null = null;
      if (this.selectedFile) {
        imageUrl = await this.reviewsService.uploadImage(this.selectedFile, currentUser.id);
      }

      await this.reviewsService.create({
        user_id: currentUser.id,
        user_name: this.authService.profile()?.display_name || currentUser.email || null,
        rating: this.rating,
        comment: this.comment.trim(),
        image_url: imageUrl
      });

      this.success = true;
      setTimeout(() => this.router.navigate(['/reviews']), 1200);
    } catch (err) {
      this.error = 'Something went wrong. Please try again.';
      console.error(err);
    } finally {
      this.submitting = false;
    }
  }
}
