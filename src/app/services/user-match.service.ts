import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse } from '../models/api.model';
import { ApiUserMatchResult } from '../models/user-match-result.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserMatchService {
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

  getUserMatchResults(): Observable<ApiResponse<ApiUserMatchResult[]>> {
    return this.http.get<ApiResponse<ApiUserMatchResult[]>>(`${this.apiUrl}/user/matches/results`, {
      headers: this.getHeaders()
    });
  }

  saveUserMatchResult(data: { matchId: number; predictedResult: string }): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/user/matches/results`, data, {
      headers: this.getHeaders()
    });
  }

  deleteUserMatchResult(matchId: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/user/matches/results/${matchId}`, {
      headers: this.getHeaders()
    });
  }

  getUserMatchResultByMatchId(matchId: number): Observable<ApiResponse<ApiUserMatchResult>> {
    return this.http.get<ApiResponse<ApiUserMatchResult>>(`${this.apiUrl}/user/matches/results/${matchId}`, {
      headers: this.getHeaders()
    });
  }
}

