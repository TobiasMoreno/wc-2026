import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SidebarModule } from 'primeng/sidebar';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { OverlayPanelModule } from 'primeng/overlaypanel';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    InputTextModule,
    ButtonModule,
    SidebarModule,
    AvatarModule,
    MenuModule,
    OverlayPanelModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isAuthenticated = input<boolean>(false);
  userInfo = input<{ name: string; email: string; picture?: string } | null>(null);
  
  searchQuery = signal<string>('');
  
  searchChange = output<string>();
  filtersToggle = output<void>();
  logout = output<void>();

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

  onLogout(): void {
    this.logout.emit();
  }
}

