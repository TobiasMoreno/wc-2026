import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, ApiMatch } from '../models/api.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = environment.apiUrl;

  private getHeaders(): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    
    const token = this.authService.getToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    
    return headers;
  }

  getMatches(): Observable<ApiResponse<ApiMatch[]>> {
    return this.http.get<ApiResponse<ApiMatch[]>>(`${this.apiUrl}/matches`, {
      headers: this.getHeaders()
    });
  }

  getMatch(id: number): Observable<ApiResponse<ApiMatch>> {
    return this.http.get<ApiResponse<ApiMatch>>(`${this.apiUrl}/matches/${id}`, {
      headers: this.getHeaders()
    });
  }

  getMatchesByPhase(phase: string): Observable<ApiResponse<ApiMatch[]>> {
    return this.http.get<ApiResponse<ApiMatch[]>>(`${this.apiUrl}/matches/phase/${phase}`, {
      headers: this.getHeaders()
    });
  }

  updateMatchResult(matchId: number, homeScore: number, awayScore: number): Observable<ApiResponse<ApiMatch>> {
    return this.http.put<ApiResponse<ApiMatch>>(
      `${this.apiUrl}/matches/${matchId}/result`,
      { homeScore, awayScore },
      { headers: this.getHeaders() }
    );
  }
}

