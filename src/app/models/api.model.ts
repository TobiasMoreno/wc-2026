export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
  picture: string;
  role: string;
}

export interface ApiMatch {
  id: number;
  date: string;
  city: string;
  stadium: string;
  phase: string;
  group?: string; // A-L para fase de grupos, null/undefined para eliminatorias
  homeTeam: ApiTeam;
  awayTeam: ApiTeam;
  homeScore?: number;
  awayScore?: number;
}

export interface ApiTeam {
  id: number;
  name: string;
  flagUrl: string;
}

