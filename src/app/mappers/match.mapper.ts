import { ApiMatch, ApiTeam } from '../models/api.model';
import { Match, Team, Stadium, Phase } from '../models';
import { ApiUserMatchResult, UserMatchResult } from '../models/user-match-result.model';

/**
 * Mapea la fase del backend al tipo Phase del frontend
 */
function mapPhase(backendPhase: string): Phase {
  const phaseMap: Record<string, Phase> = {
    'GROUP': 'group',
    'ROUND_OF_32': 'round-of-32',
    'ROUND_OF_16': 'round-of-16',
    'QUARTER_FINAL': 'quarterfinal',
    'SEMI_FINAL': 'semifinal',
    'THIRD_PLACE': 'third-place',
    'FINAL': 'final'
  };
  
  return phaseMap[backendPhase.toUpperCase()] || 'group';
}

/**
 * Mapea ApiTeam a Team del frontend
 */
function mapTeam(apiTeam: ApiTeam): Team {
  // Extraer código del país del nombre o usar el ID como fallback
  const code = extractCountryCode(apiTeam.name) || apiTeam.id.toString();
  
  return {
    id: apiTeam.id.toString(),
    name: apiTeam.name,
    code: code,
    flag: apiTeam.flagUrl
  };
}

/**
 * Extrae el código del país del nombre del equipo
 */
function extractCountryCode(teamName: string): string {
  // Mapeo básico de países comunes
  const countryCodes: Record<string, string> = {
    'Argentina': 'ARG',
    'Brasil': 'BRA',
    'Chile': 'CHL',
    'Colombia': 'COL',
    'Ecuador': 'ECU',
    'Perú': 'PER',
    'Uruguay': 'URY',
    'Paraguay': 'PRY',
    'Venezuela': 'VEN',
    'Bolivia': 'BOL',
    'México': 'MEX',
    'Estados Unidos': 'USA',
    'Canadá': 'CAN',
    'España': 'ESP',
    'Francia': 'FRA',
    'Alemania': 'DEU',
    'Italia': 'ITA',
    'Inglaterra': 'ENG',
    'Portugal': 'PRT',
    'Países Bajos': 'NLD'
  };
  
  return countryCodes[teamName] || teamName.substring(0, 3).toUpperCase();
}

/**
 * Crea un Stadium básico desde los datos del backend
 */
function createStadium(city: string, stadiumName: string): Stadium {
  return {
    id: `${city}-${stadiumName}`.toLowerCase().replace(/\s+/g, '-'),
    name: stadiumName,
    city: city,
    country: 'Estados Unidos', // Por defecto para Mundial 2026
    capacity: 0 // No disponible en el backend
  };
}

/**
 * Determina el estado del partido basado en los scores
 */
function determineStatus(homeScore?: number, awayScore?: number): 'scheduled' | 'live' | 'finished' {
  if (homeScore !== undefined && homeScore !== null && 
      awayScore !== undefined && awayScore !== null) {
    return 'finished';
  }
  // Aquí podrías agregar lógica para determinar si está 'live'
  // Por ahora, si tiene fecha pasada pero no resultado, podría ser 'live'
  return 'scheduled';
}

/**
 * Convierte ApiMatch del backend a Match del frontend
 */
export function mapApiMatchToMatch(apiMatch: ApiMatch): Match {
  const dateTime = new Date(apiMatch.date);
  const status = determineStatus(apiMatch.homeScore, apiMatch.awayScore);
  
  // Extraer grupo si está en fase de grupos
  const phase = mapPhase(apiMatch.phase);
  const group = phase === 'group' ? apiMatch.group : undefined;
  
  const match: Match = {
    id: apiMatch.id.toString(),
    phase: phase,
    group: group,
    matchNumber: apiMatch.id, // Usar el ID como número de partido
    homeTeam: mapTeam(apiMatch.homeTeam),
    awayTeam: mapTeam(apiMatch.awayTeam),
    stadium: createStadium(apiMatch.city, apiMatch.stadium),
    dateTime: dateTime,
    status: status,
    result: (apiMatch.homeScore !== undefined && apiMatch.homeScore !== null && 
             apiMatch.awayScore !== undefined && apiMatch.awayScore !== null) ? {
      homeScore: apiMatch.homeScore,
      awayScore: apiMatch.awayScore
    } : undefined
  };
  
  console.log('Mapping match:', {
    apiPhase: apiMatch.phase,
    mappedPhase: phase,
    hasGroup: !!group,
    dateTime: dateTime
  });
  
  return match;
}


/**
 * Convierte un array de ApiMatch a Match[]
 */
export function mapApiMatchesToMatches(apiMatches: ApiMatch[]): Match[] {
  return apiMatches.map(mapApiMatchToMatch);
}

/**
 * Convierte ApiUserMatchResult del backend a UserMatchResult del frontend
 */
export function mapApiUserMatchResultToUserMatchResult(apiResult: ApiUserMatchResult): UserMatchResult {
  return {
    id: apiResult.id,
    match: mapApiMatchToMatch(apiResult.match),
    homeScore: apiResult.homeScore,
    awayScore: apiResult.awayScore
  };
}

/**
 * Convierte un array de ApiUserMatchResult a UserMatchResult[]
 */
export function mapApiUserMatchResultsToUserMatchResults(apiResults: ApiUserMatchResult[]): UserMatchResult[] {
  return apiResults.map(mapApiUserMatchResultToUserMatchResult);
}

