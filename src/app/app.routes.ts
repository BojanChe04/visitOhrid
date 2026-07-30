import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home/home').then(m => m.Home)
  },
  {
    path: 'landmarks',
    loadChildren: () => import('./features/landmarks/landmarks.routes').then(m => m.LANDMARKS_ROUTES)
  },
  {
    path: 'accommodations',
    loadChildren: () => import('./features/accommodations/accommodations.routes').then(m => m.ACCOMMODATIONS_ROUTES)
  },
  {
    path: 'restaurants',
    loadChildren: () => import('./features/restaurants/restaurants.routes').then(m => m.RESTAURANTS_ROUTES)
  },
  {
    path: 'transport',
    loadComponent: () => import('./features/transport/transport/transport').then(m => m.Transport)
  },
  {
    path: 'events',
    loadChildren: () => import('./features/events/events.routes').then(m => m.EVENTS_ROUTES)
  },
  {
    path: 'activities',
    loadChildren: () => import('./features/activities/activities.routes').then(m => m.ACTIVITIES_ROUTES)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile/profile').then(m => m.Profile),
    canActivate: [authGuard]
  },
  {
    path: 'reviews',
    loadChildren: () => import('./features/reviews/reviews.routes').then(m => m.REVIEWS_ROUTES)
  },
  {
    path: 'trip-planner',
    loadComponent: () => import('./features/trip-planner/trip-planner').then(m => m.TripPlanner),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '' }
];
