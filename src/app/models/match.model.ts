import { Team } from './team.model';
import { Stadium } from './stadium.model';
import { Phase } from './phase.model';

export interface MatchResult {
  homeScore: number | null;
  awayScore: number | null;
  homePenalties?: number | null;
  awayPenalties?: number | null;
}

export interface Match {
  id: string;
  phase: Phase;
  group?: string; // For group stage matches
  round?: string; // For knockout stage (e.g., 'Round of 32', 'Quarterfinal', etc.)
  matchNumber: number;
  homeTeam: Team;
  awayTeam: Team;
  stadium: Stadium;
  dateTime: Date; // UTC date
  status: 'scheduled' | 'live' | 'finished';
  result?: MatchResult;
  attendance?: number;
}

