import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {
  searchQuery = signal<string>('');
  filtersVisible = signal<boolean>(false);

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  setFiltersVisible(visible: boolean): void {
    this.filtersVisible.set(visible);
  }

  toggleFilters(): void {
    this.filtersVisible.set(!this.filtersVisible());
  }
}

