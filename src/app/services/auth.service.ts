import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ApiResponse, AuthResponse } from '../models/api.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  private tokenSubject = new BehaviorSubject<string | null>(null);
  public token$ = this.tokenSubject.asObservable();

  constructor() {
    // Recuperar token del localStorage al iniciar
    const savedToken = localStorage.getItem('jwt_token');
    if (savedToken) {
      this.tokenSubject.next(savedToken);
    }
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  setToken(token: string) {
    this.tokenSubject.next(token);
    localStorage.setItem('jwt_token', token);
  }

  clearToken() {
    this.tokenSubject.next(null);
    localStorage.removeItem('jwt_token');
  }

  isAuthenticated(): boolean {
    return this.tokenSubject.value !== null;
  }

  register(data: { email: string; name: string; picture?: string }): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/auth/register`, data)
      .pipe(
        tap(response => {
          if (response.success && response.data.token) {
            this.setToken(response.data.token);
          }
        })
      );
  }

  login(data: { email: string; name: string; picture?: string }): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.apiUrl}/auth/login`, data)
      .pipe(
        tap(response => {
          if (response.success && response.data.token) {
            this.setToken(response.data.token);
          }
        })
      );
  }

  logout() {
    this.clearToken();
  }

  isAdmin(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    try {
      // Decodificar el JWT (payload es base64)
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      return decoded.role === 'ADMIN';
    } catch (error) {
      console.error('Error decoding token:', error);
      return false;
    }
  }

  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      return decoded.role || null;
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }
}

