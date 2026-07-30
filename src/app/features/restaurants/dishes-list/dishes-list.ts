import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Dishes } from '../dishes';
import { Dish } from '../models/dish.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dishes-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dishes-list.html',
  styleUrl: './dishes-list.css',
})
export class DishesList implements OnInit {
  dishes: Dish[] = [];
  filtered: Dish[] = [];
  loading = true;
  error: string | null = null;
  searchTerm = '';
  expandedIds = new Set<string>();

  constructor(
    private dishesService: Dishes,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    try {
      this.dishes = await this.dishesService.getAll();
      this.applyFilter();
    } catch (err) {
      this.error = 'We could not load the dishes.';
      console.error(err);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  applyFilter() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filtered = term
      ? this.dishes.filter(d =>
        d.name.toLowerCase().includes(term) ||
        d.description.toLowerCase().includes(term)
      )
      : [...this.dishes];
  }
  toggleExpand(id: string) {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
  }

  isExpanded(id: string): boolean {
    return this.expandedIds.has(id);
  }
}
