import { Routes } from '@angular/router';

export const ACTIVITIES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./activities-list/activities-list').then(m => m.ActivitiesList)
  },
  {
    path: ':id',
    loadComponent: () => import('./activity-detail/activity-detail').then(m => m.ActivityDetail)
  }
];
