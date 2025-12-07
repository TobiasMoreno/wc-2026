import { Component, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SidebarModule } from 'primeng/sidebar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    ButtonModule,
    SidebarModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  searchQuery = signal<string>('');
  
  searchChange = output<string>();
  filtersToggle = output<void>();

  onSearchChange(): void {
    this.searchChange.emit(this.searchQuery());
  }

  clearSearch(): void {
    this.searchQuery.set('');
    this.onSearchChange();
  }

  toggleFilters(): void {
    this.filtersToggle.emit();
  }
}

