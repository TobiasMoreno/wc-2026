import { ApiMatch } from './api.model';
import { Match } from './match.model';

export type PredictedResult = 'HOME_WIN' | 'DRAW' | 'AWAY_WIN';

export interface ApiUserMatchResult {
  id: number;
  match: ApiMatch;
  predictedResult: PredictedResult;
}

export interface UserMatchResult {
  id: number;
  match: Match;
  predictedResult: PredictedResult;
}

