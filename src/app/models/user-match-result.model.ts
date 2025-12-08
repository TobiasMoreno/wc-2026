import { ApiMatch } from './api.model';
import { Match } from './match.model';

export interface ApiUserMatchResult {
  id: number;
  match: ApiMatch;
  homeScore: number | null;
  awayScore: number | null;
}

export interface UserMatchResult {
  id: number;
  match: Match;
  homeScore: number | null;
  awayScore: number | null;
}

