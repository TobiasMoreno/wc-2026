import { Team, Stadium, Match, MatchResult } from '../models';

// Equipos del Mundial 2026
export const TEAMS: Team[] = [
  // Grupo A
  { id: 'arg', name: 'Argentina', code: 'ARG', group: 'A' },
  { id: 'per', name: 'Perú', code: 'PER', group: 'A' },
  { id: 'chl', name: 'Chile', code: 'CHL', group: 'A' },
  { id: 'ecu', name: 'Ecuador', code: 'ECU', group: 'A' },
  
  // Grupo B
  { id: 'bra', name: 'Brasil', code: 'BRA', group: 'B' },
  { id: 'col', name: 'Colombia', code: 'COL', group: 'B' },
  { id: 'ven', name: 'Venezuela', code: 'VEN', group: 'B' },
  { id: 'bol', name: 'Bolivia', code: 'BOL', group: 'B' },
  
  // Grupo C
  { id: 'mex', name: 'México', code: 'MEX', group: 'C' },
  { id: 'usa', name: 'Estados Unidos', code: 'USA', group: 'C' },
  { id: 'can', name: 'Canadá', code: 'CAN', group: 'C' },
  { id: 'jam', name: 'Jamaica', code: 'JAM', group: 'C' },
  
  // Grupo D
  { id: 'fra', name: 'Francia', code: 'FRA', group: 'D' },
  { id: 'ger', name: 'Alemania', code: 'GER', group: 'D' },
  { id: 'esp', name: 'España', code: 'ESP', group: 'D' },
  { id: 'ita', name: 'Italia', code: 'ITA', group: 'D' },
  
  // Grupo E
  { id: 'eng', name: 'Inglaterra', code: 'ENG', group: 'E' },
  { id: 'ned', name: 'Países Bajos', code: 'NED', group: 'E' },
  { id: 'bel', name: 'Bélgica', code: 'BEL', group: 'E' },
  { id: 'por', name: 'Portugal', code: 'POR', group: 'E' },
  
  // Grupo F
  { id: 'jpn', name: 'Japón', code: 'JPN', group: 'F' },
  { id: 'kor', name: 'Corea del Sur', code: 'KOR', group: 'F' },
  { id: 'aus', name: 'Australia', code: 'AUS', group: 'F' },
  { id: 'sau', name: 'Arabia Saudita', code: 'SAU', group: 'F' },
  
  // Grupo G
  { id: 'mor', name: 'Marruecos', code: 'MAR', group: 'G' },
  { id: 'sen', name: 'Senegal', code: 'SEN', group: 'G' },
  { id: 'egy', name: 'Egipto', code: 'EGY', group: 'G' },
  { id: 'tun', name: 'Túnez', code: 'TUN', group: 'G' },
  
  // Grupo H
  { id: 'nzl', name: 'Nueva Zelanda', code: 'NZL', group: 'H' },
  { id: 'idn', name: 'Indonesia', code: 'IDN', group: 'H' },
  { id: 'tha', name: 'Tailandia', code: 'THA', group: 'H' },
  { id: 'vnm', name: 'Vietnam', code: 'VNM', group: 'H' },
  
  // Grupo I
  { id: 'civ', name: 'Costa de Marfil', code: 'CIV', group: 'I' },
  { id: 'gha', name: 'Ghana', code: 'GHA', group: 'I' },
  { id: 'cmr', name: 'Camerún', code: 'CMR', group: 'I' },
  { id: 'nga', name: 'Nigeria', code: 'NGA', group: 'I' },
  
  // Grupo J
  { id: 'uru', name: 'Uruguay', code: 'URU', group: 'J' },
  { id: 'crc', name: 'Costa Rica', code: 'CRC', group: 'J' },
  { id: 'pan', name: 'Panamá', code: 'PAN', group: 'J' },
  { id: 'hnd', name: 'Honduras', code: 'HND', group: 'J' },
  
  // Grupo K
  { id: 'cro', name: 'Croacia', code: 'CRO', group: 'K' },
  { id: 'srb', name: 'Serbia', code: 'SRB', group: 'K' },
  { id: 'pol', name: 'Polonia', code: 'POL', group: 'K' },
  { id: 'svk', name: 'Eslovaquia', code: 'SVK', group: 'K' },
  
  // Grupo L
  { id: 'den', name: 'Dinamarca', code: 'DEN', group: 'L' },
  { id: 'swe', name: 'Suecia', code: 'SWE', group: 'L' },
  { id: 'nor', name: 'Noruega', code: 'NOR', group: 'L' },
  { id: 'fin', name: 'Finlandia', code: 'FIN', group: 'L' },
];

// Estadios del Mundial 2026 (sedes principales)
export const STADIUMS: Stadium[] = [
  { id: 'metlife', name: 'MetLife Stadium', city: 'East Rutherford', country: 'Estados Unidos', capacity: 82500 },
  { id: 'sofi', name: 'SoFi Stadium', city: 'Inglewood', country: 'Estados Unidos', capacity: 70240 },
  { id: 'arrowhead', name: 'Arrowhead Stadium', city: 'Kansas City', country: 'Estados Unidos', capacity: 76416 },
  { id: 'atandt', name: 'AT&T Stadium', city: 'Arlington', country: 'Estados Unidos', capacity: 105000 },
  { id: 'mercedes', name: 'Mercedes-Benz Stadium', city: 'Atlanta', country: 'Estados Unidos', capacity: 71000 },
  { id: 'lincoln', name: 'Lincoln Financial Field', city: 'Filadelfia', country: 'Estados Unidos', capacity: 69296 },
  { id: 'azteca', name: 'Estadio Azteca', city: 'Ciudad de México', country: 'México', capacity: 87523 },
  { id: 'akron', name: 'Estadio Akron', city: 'Guadalajara', country: 'México', capacity: 49250 },
  { id: 'bbva', name: 'Estadio BBVA', city: 'Monterrey', country: 'México', capacity: 53460 },
  { id: 'bc', name: 'BC Place', city: 'Vancouver', country: 'Canadá', capacity: 54500 },
  { id: 'bmo', name: 'BMO Field', city: 'Toronto', country: 'Canadá', capacity: 30000 },
];

// Función helper para crear fechas
function createDate(year: number, month: number, day: number, hour: number, minute: number = 0): Date {
  return new Date(Date.UTC(year, month - 1, day, hour, minute));
}

// Función helper para crear partidos de grupo
function createGroupMatch(
  id: string,
  group: string,
  matchNum: number,
  homeId: string,
  awayId: string,
  stadiumId: string,
  date: Date
): Match {
  const homeTeam = TEAMS.find(t => t.id === homeId)!;
  const awayTeam = TEAMS.find(t => t.id === awayId)!;
  const stadium = STADIUMS.find(s => s.id === stadiumId)!;

  return {
    id,
    phase: 'group',
    group,
    matchNumber: matchNum,
    homeTeam,
    awayTeam,
    stadium,
    dateTime: date,
    status: 'scheduled',
  };
}

// Función helper para crear partidos eliminatorios
function createKnockoutMatch(
  id: string,
  phase: Match['phase'],
  round: string,
  matchNum: number,
  homeId: string | null,
  awayId: string | null,
  stadiumId: string,
  date: Date
): Match {
  const homeTeam = homeId ? TEAMS.find(t => t.id === homeId)! : TEAMS[0]; // Placeholder
  const awayTeam = awayId ? TEAMS.find(t => t.id === awayId)! : TEAMS[1]; // Placeholder
  const stadium = STADIUMS.find(s => s.id === stadiumId)!;

  return {
    id,
    phase,
    round,
    matchNumber: matchNum,
    homeTeam,
    awayTeam,
    stadium,
    dateTime: date,
    status: 'scheduled',
  };
}

// Partidos de la Fase de Grupos (algunos ejemplos representativos)
export const GROUP_MATCHES: Match[] = [
  // Grupo A
  createGroupMatch('ga1', 'A', 1, 'arg', 'per', 'metlife', createDate(2026, 6, 11, 20)),
  createGroupMatch('ga2', 'A', 2, 'chl', 'ecu', 'sofi', createDate(2026, 6, 12, 17)),
  createGroupMatch('ga3', 'A', 3, 'arg', 'chl', 'arrowhead', createDate(2026, 6, 17, 20)),
  createGroupMatch('ga4', 'A', 4, 'per', 'ecu', 'atandt', createDate(2026, 6, 18, 17)),
  createGroupMatch('ga5', 'A', 5, 'arg', 'ecu', 'mercedes', createDate(2026, 6, 23, 20)),
  createGroupMatch('ga6', 'A', 6, 'per', 'chl', 'lincoln', createDate(2026, 6, 24, 17)),
  
  // Grupo B
  createGroupMatch('gb1', 'B', 1, 'bra', 'col', 'azteca', createDate(2026, 6, 12, 20)),
  createGroupMatch('gb2', 'B', 2, 'ven', 'bol', 'akron', createDate(2026, 6, 13, 17)),
  createGroupMatch('gb3', 'B', 3, 'bra', 'ven', 'bbva', createDate(2026, 6, 18, 20)),
  createGroupMatch('gb4', 'B', 4, 'col', 'bol', 'bc', createDate(2026, 6, 19, 17)),
  createGroupMatch('gb5', 'B', 5, 'bra', 'bol', 'bmo', createDate(2026, 6, 24, 20)),
  createGroupMatch('gb6', 'B', 6, 'col', 'ven', 'metlife', createDate(2026, 6, 25, 17)),
  
  // Grupo C
  createGroupMatch('gc1', 'C', 1, 'mex', 'usa', 'azteca', createDate(2026, 6, 13, 20)),
  createGroupMatch('gc2', 'C', 2, 'can', 'jam', 'bmo', createDate(2026, 6, 14, 17)),
  createGroupMatch('gc3', 'C', 3, 'mex', 'can', 'akron', createDate(2026, 6, 19, 20)),
  createGroupMatch('gc4', 'C', 4, 'usa', 'jam', 'sofi', createDate(2026, 6, 20, 17)),
  createGroupMatch('gc5', 'C', 5, 'mex', 'jam', 'bbva', createDate(2026, 6, 25, 20)),
  createGroupMatch('gc6', 'C', 6, 'usa', 'can', 'arrowhead', createDate(2026, 6, 26, 17)),
  
  // Más grupos (simplificados por espacio, pero la estructura es la misma)
  // Grupo D
  createGroupMatch('gd1', 'D', 1, 'fra', 'ger', 'mercedes', createDate(2026, 6, 14, 20)),
  createGroupMatch('gd2', 'D', 2, 'esp', 'ita', 'lincoln', createDate(2026, 6, 15, 17)),
  createGroupMatch('gd3', 'D', 3, 'fra', 'esp', 'atandt', createDate(2026, 6, 20, 20)),
  createGroupMatch('gd4', 'D', 4, 'ger', 'ita', 'metlife', createDate(2026, 6, 21, 17)),
  createGroupMatch('gd5', 'D', 5, 'fra', 'ita', 'sofi', createDate(2026, 6, 26, 20)),
  createGroupMatch('gd6', 'D', 6, 'ger', 'esp', 'arrowhead', createDate(2026, 6, 27, 17)),
  
  // Grupo E
  createGroupMatch('ge1', 'E', 1, 'eng', 'ned', 'bc', createDate(2026, 6, 15, 20)),
  createGroupMatch('ge2', 'E', 2, 'bel', 'por', 'bmo', createDate(2026, 6, 16, 17)),
  createGroupMatch('ge3', 'E', 3, 'eng', 'bel', 'azteca', createDate(2026, 6, 21, 20)),
  createGroupMatch('ge4', 'E', 4, 'ned', 'por', 'akron', createDate(2026, 6, 22, 17)),
  createGroupMatch('ge5', 'E', 5, 'eng', 'por', 'bbva', createDate(2026, 6, 27, 20)),
  createGroupMatch('ge6', 'E', 6, 'ned', 'bel', 'mercedes', createDate(2026, 6, 28, 17)),
];

// Partidos de Fase Eliminatoria (ejemplos)
export const KNOCKOUT_MATCHES: Match[] = [
  // Round of 32
  createKnockoutMatch('ko1', 'round-of-32', 'Round of 32', 1, 'arg', 'col', 'metlife', createDate(2026, 7, 2, 17)),
  createKnockoutMatch('ko2', 'round-of-32', 'Round of 32', 2, 'bra', 'chl', 'sofi', createDate(2026, 7, 2, 20)),
  createKnockoutMatch('ko3', 'round-of-32', 'Round of 32', 3, 'mex', 'fra', 'azteca', createDate(2026, 7, 3, 17)),
  createKnockoutMatch('ko4', 'round-of-32', 'Round of 32', 4, 'usa', 'ger', 'arrowhead', createDate(2026, 7, 3, 20)),
  createKnockoutMatch('ko5', 'round-of-32', 'Round of 32', 5, 'eng', 'jpn', 'atandt', createDate(2026, 7, 4, 17)),
  createKnockoutMatch('ko6', 'round-of-32', 'Round of 32', 6, 'esp', 'ned', 'mercedes', createDate(2026, 7, 4, 20)),
  
  // Round of 16
  createKnockoutMatch('r16-1', 'round-of-16', 'Round of 16', 1, null, null, 'metlife', createDate(2026, 7, 6, 17)),
  createKnockoutMatch('r16-2', 'round-of-16', 'Round of 16', 2, null, null, 'sofi', createDate(2026, 7, 6, 20)),
  createKnockoutMatch('r16-3', 'round-of-16', 'Round of 16', 3, null, null, 'azteca', createDate(2026, 7, 7, 17)),
  createKnockoutMatch('r16-4', 'round-of-16', 'Round of 16', 4, null, null, 'arrowhead', createDate(2026, 7, 7, 20)),
  
  // Cuartos de Final
  createKnockoutMatch('qf1', 'quarterfinal', 'Quarterfinal', 1, null, null, 'atandt', createDate(2026, 7, 10, 17)),
  createKnockoutMatch('qf2', 'quarterfinal', 'Quarterfinal', 2, null, null, 'mercedes', createDate(2026, 7, 10, 20)),
  createKnockoutMatch('qf3', 'quarterfinal', 'Quarterfinal', 3, null, null, 'azteca', createDate(2026, 7, 11, 17)),
  createKnockoutMatch('qf4', 'quarterfinal', 'Quarterfinal', 4, null, null, 'metlife', createDate(2026, 7, 11, 20)),
  
  // Semifinales
  createKnockoutMatch('sf1', 'semifinal', 'Semifinal', 1, null, null, 'sofi', createDate(2026, 7, 15, 20)),
  createKnockoutMatch('sf2', 'semifinal', 'Semifinal', 2, null, null, 'metlife', createDate(2026, 7, 16, 20)),
  
  // Tercer Puesto
  createKnockoutMatch('tp1', 'third-place', 'Third Place', 1, null, null, 'arrowhead', createDate(2026, 7, 19, 17)),
  
  // Final
  createKnockoutMatch('final1', 'final', 'Final', 1, null, null, 'metlife', createDate(2026, 7, 19, 20)),
];

// Todos los partidos combinados
export const ALL_MATCHES: Match[] = [...GROUP_MATCHES, ...KNOCKOUT_MATCHES];

