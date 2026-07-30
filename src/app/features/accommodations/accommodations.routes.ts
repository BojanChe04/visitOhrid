import { Routes } from '@angular/router';

export const ACCOMMODATIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./accommodations-list/accommodations-list').then(m => m.AccommodationsList)
  },
  {
    path: ':id',
    loadComponent: () => import('./accommodation-detail/accommodation-detail').then(m => m.AccommodationDetail)
  }
];
