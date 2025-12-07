import { Injectable, signal, computed } from '@angular/core';
import { Match, Team, Stadium, Phase, MatchResult } from '../models';
import { ALL_MATCHES, TEAMS, STADIUMS } from '../data/worldcup-data';

@Injectable({
  providedIn: 'root'
})
export class WorldCupService {
  // Signal para todos los partidos (permite reactividad)
  private matchesSignal = signal<Match[]>(ALL_MATCHES);

  // Getters públicos como computed signals
  matches = computed(() => this.matchesSignal());
  
  teams = signal<Team[]>(TEAMS);
  stadiums = signal<Stadium[]>(STADIUMS);

  constructor() {}

  /**
   * Obtiene todos los partidos
   */
  getAllMatches(): Match[] {
    return this.matches();
  }

  /**
   * Obtiene partidos filtrados por fase
   */
  getMatchesByPhase(phase: Phase): Match[] {
    return this.matches().filter(m => m.phase === phase);
  }

  /**
   * Obtiene partidos de un grupo específico
   */
  getMatchesByGroup(group: string): Match[] {
    return this.matches().filter(m => m.phase === 'group' && m.group === group);
  }

  /**
   * Obtiene partidos de una ronda eliminatoria específica
   */
  getMatchesByRound(round: string): Match[] {
    return this.matches().filter(m => m.round === round);
  }

  /**
   * Agrupa partidos por fase
   */
  getMatchesGroupedByPhase(): Map<Phase, Match[]> {
    const grouped = new Map<Phase, Match[]>();
    this.matches().forEach(match => {
      if (!grouped.has(match.phase)) {
        grouped.set(match.phase, []);
      }
      grouped.get(match.phase)!.push(match);
    });
    return grouped;
  }

  /**
   * Obtiene partidos por equipo
   */
  getMatchesByTeam(teamId: string): Match[] {
    return this.matches().filter(
      m => m.homeTeam.id === teamId || m.awayTeam.id === teamId
    );
  }

  /**
   * Obtiene partidos por estadio
   */
  getMatchesByStadium(stadiumId: string): Match[] {
    return this.matches().filter(m => m.stadium.id === stadiumId);
  }

  /**
   * Obtiene partidos por ciudad
   */
  getMatchesByCity(city: string): Match[] {
    return this.matches().filter(m => 
      m.stadium.city.toLowerCase().includes(city.toLowerCase())
    );
  }

  /**
   * Busca partidos, equipos o estadios
   */
  search(query: string): {
    matches: Match[];
    teams: Team[];
    stadiums: Stadium[];
  } {
    const lowerQuery = query.toLowerCase();
    
    const matches = this.matches().filter(m => 
      m.homeTeam.name.toLowerCase().includes(lowerQuery) ||
      m.awayTeam.name.toLowerCase().includes(lowerQuery) ||
      m.stadium.name.toLowerCase().includes(lowerQuery) ||
      m.stadium.city.toLowerCase().includes(lowerQuery) ||
      (m.group && m.group.toLowerCase().includes(lowerQuery)) ||
      (m.round && m.round.toLowerCase().includes(lowerQuery))
    );

    const teams = this.teams().filter(t =>
      t.name.toLowerCase().includes(lowerQuery) ||
      t.code.toLowerCase().includes(lowerQuery)
    );

    const stadiums = this.stadiums().filter(s =>
      s.name.toLowerCase().includes(lowerQuery) ||
      s.city.toLowerCase().includes(lowerQuery) ||
      s.country.toLowerCase().includes(lowerQuery)
    );

    return { matches, teams, stadiums };
  }

  /**
   * Actualiza el resultado de un partido
   */
  updateMatchResult(matchId: string, result: MatchResult): void {
    const matches = this.matches().map(match => {
      if (match.id === matchId) {
        return {
          ...match,
          result,
          status: result.homeScore !== null && result.awayScore !== null 
            ? 'finished' 
            : match.status
        };
      }
      return match;
    });
    this.matchesSignal.set(matches);
  }

  /**
   * Convierte una fecha UTC a horario local del usuario
   */
  toLocalTime(utcDate: Date): Date {
    return new Date(utcDate);
  }

  /**
   * Formatea una fecha para mostrar
   */
  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    }).format(date);
  }

  /**
   * Obtiene el partido por ID
   */
  getMatchById(id: string): Match | undefined {
    return this.matches().find(m => m.id === id);
  }

  /**
   * Obtiene todos los grupos (A-L)
   */
  getGroups(): string[] {
    const groups = new Set<string>();
    this.matches()
      .filter(m => m.group)
      .forEach(m => groups.add(m.group!));
    return Array.from(groups).sort();
  }

  /**
   * Obtiene todas las ciudades donde se juegan partidos
   */
  getCities(): string[] {
    const cities = new Set<string>();
    this.matches().forEach(m => cities.add(m.stadium.city));
    return Array.from(cities).sort();
  }

  /**
   * Obtiene todos los estadios únicos
   */
  getAllStadiums(): Stadium[] {
    return this.stadiums();
  }
}

