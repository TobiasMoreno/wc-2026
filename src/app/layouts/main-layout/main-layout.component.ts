import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { AuthService } from '../../services/auth.service';
import { HeaderService } from '../../services/header.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private headerService = inject(HeaderService);
  
  isAuthenticated = computed(() => this.authService.isAuthenticated());
  userInfo = signal<{ name: string; email: string; picture?: string } | null>(null);

  ngOnInit() {
    // Escuchar cambios en el token para actualizar el estado
    this.authService.token$.subscribe(token => {
      if (token) {
        // Decodificar el token JWT para obtener información del usuario
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          this.userInfo.set({
            name: payload.name || payload.email,
            email: payload.email,
            picture: payload.picture
          });
        } catch (e) {
          console.error('Error decoding token:', e);
        }
      } else {
        this.userInfo.set(null);
      }
    });
  }

  onSearchChange(query: string): void {
    this.headerService.setSearchQuery(query);
  }

  onFiltersToggle(): void {
    this.headerService.toggleFilters();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

