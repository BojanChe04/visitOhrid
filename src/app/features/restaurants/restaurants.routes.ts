import { Routes } from '@angular/router';

export const RESTAURANTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./eat-landing/eat-landing').then(m => m.EatLanding)
  },
  {
    path: 'list',
    loadComponent: () => import('./restaurants-list/restaurants-list').then(m => m.RestaurantsList)
  },
  {
    path: 'dishes',
    loadComponent: () => import('./dishes-list/dishes-list').then(m => m.DishesList)
  },
  {
    path: ':id',
    loadComponent: () => import('./restaurant-detail/restaurant-detail').then(m => m.RestaurantDetail)
  }
];
