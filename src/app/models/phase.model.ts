export type Phase = 
  | 'group' 
  | 'round-of-32' 
  | 'round-of-16' 
  | 'quarterfinal' 
  | 'semifinal' 
  | 'third-place' 
  | 'final';

export interface PhaseInfo {
  id: Phase;
  name: string;
  displayName: string;
  order: number;
}

export const PHASES: PhaseInfo[] = [
  { id: 'group', name: 'group', displayName: 'Fase de Grupos', order: 1 },
  { id: 'round-of-32', name: 'round-of-32', displayName: 'Octavos de Final', order: 2 },
  { id: 'round-of-16', name: 'round-of-16', displayName: 'Octavos de Final (16)', order: 3 },
  { id: 'quarterfinal', name: 'quarterfinal', displayName: 'Cuartos de Final', order: 4 },
  { id: 'semifinal', name: 'semifinal', displayName: 'Semifinales', order: 5 },
  { id: 'third-place', name: 'third-place', displayName: 'Tercer Puesto', order: 6 },
  { id: 'final', name: 'final', displayName: 'Final', order: 7 },
];

