import { Routes } from '@angular/router';

export const EVENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./events-list/events-list').then(m => m.EventsList)
  },
  {
    path: ':id',
    loadComponent: () => import('./event-detail/event-detail').then(m => m.EventDetail)
  }
];
