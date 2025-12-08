import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse } from '../models/api.model';
import { AuthService } from './auth.service';

export interface ProdeGroup {
  id: number;
  name: string;
}

export interface RankingEntry {
  userId: number;
  userName: string;
  userEmail: string;
  pictureUrl?: string;
  totalPoints: number;
  position: number;
}

export interface JoinGroupRequest {
  groupName: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class GroupService {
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

  joinGroup(request: JoinGroupRequest): Observable<ApiResponse<ProdeGroup>> {
    return this.http.post<ApiResponse<ProdeGroup>>(`${this.apiUrl}/groups/join`, request, {
      headers: this.getHeaders()
    });
  }

  getGroupRanking(): Observable<ApiResponse<RankingEntry[]>> {
    return this.http.get<ApiResponse<RankingEntry[]>>(`${this.apiUrl}/groups/ranking`, {
      headers: this.getHeaders()
    });
  }
}

