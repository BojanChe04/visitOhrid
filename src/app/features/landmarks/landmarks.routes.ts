import { Routes } from '@angular/router';

export const LANDMARKS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./landmarks-list/landmarks-list').then(m => m.LandmarksList)
  },
  {
    path: ':id',
    loadComponent: () => import('./landmark-detail/landmark-detail').then(m => m.LandmarkDetail)
  }
];
