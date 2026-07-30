import { Routes } from '@angular/router';

export const REVIEWS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./review-list/review-list').then(m => m.ReviewList)
  },
  {
    path: 'new',
    loadComponent: () => import('./review-form/review-form').then(m => m.ReviewForm)
  }
];
