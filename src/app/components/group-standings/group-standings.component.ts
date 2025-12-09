import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Match, Team } from '../../models';

export interface TeamStanding {
  team: Team;
  played: number; // PJ
  wins: number; // G
  draws: number; // E
  losses: number; // P
  goalsFor: number; // GF
  goalsAgainst: number; // GC
  goalDifference: number; // DG
  points: number; // Pts
}

@Component({
  selector: 'app-group-standings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './group-standings.component.html',
  styleUrl: './group-standings.component.css'
})
export class GroupStandingsComponent {
  matches = input.required<Match[]>();

  // Agrupar partidos por grupo
  groups = computed(() => {
    const groupsMap = new Map<string, Match[]>();
    
    this.matches().forEach(match => {
      if (match.group) {
        if (!groupsMap.has(match.group)) {
          groupsMap.set(match.group, []);
        }
        groupsMap.get(match.group)!.push(match);
      }
    });
    
    return Array.from(groupsMap.entries())
      .map(([group, matches]) => ({ group, matches }))
      .sort((a, b) => a.group.localeCompare(b.group));
  });

  // Calcular estadísticas para cada grupo
  groupStandings = computed(() => {
    return this.groups().map(({ group, matches }) => {
      const standings = this.calculateGroupStandings(matches);
      return { group, standings };
    });
  });

  private calculateGroupStandings(matches: Match[]): TeamStanding[] {
    const teamStats = new Map<string, TeamStanding>();

    // Inicializar estadísticas para todos los equipos del grupo
    const teamsInGroup = new Set<string>();
    matches.forEach(match => {
      teamsInGroup.add(match.homeTeam.id);
      teamsInGroup.add(match.awayTeam.id);
    });

    teamsInGroup.forEach(teamId => {
      const team = this.findTeamInMatches(teamId, matches);
      if (team) {
        teamStats.set(teamId, {
          team,
          played: 0,
          wins: 0,
          draws: 0,
          losses: 0,
          goalsFor: 0,
          goalsAgainst: 0,
          goalDifference: 0,
          points: 0
        });
      }
    });

    // Calcular estadísticas basadas en partidos finalizados
    matches.forEach(match => {
      if (match.status === 'finished' && match.result) {
        const homeScore = match.result.homeScore ?? 0;
        const awayScore = match.result.awayScore ?? 0;
        
        const homeStats = teamStats.get(match.homeTeam.id);
        const awayStats = teamStats.get(match.awayTeam.id);

        if (homeStats && awayStats) {
          // Actualizar estadísticas del equipo local
          homeStats.played++;
          homeStats.goalsFor += homeScore;
          homeStats.goalsAgainst += awayScore;
          homeStats.goalDifference = homeStats.goalsFor - homeStats.goalsAgainst;

          // Actualizar estadísticas del equipo visitante
          awayStats.played++;
          awayStats.goalsFor += awayScore;
          awayStats.goalsAgainst += homeScore;
          awayStats.goalDifference = awayStats.goalsFor - awayStats.goalsAgainst;

          // Determinar resultado
          if (homeScore > awayScore) {
            homeStats.wins++;
            homeStats.points += 3;
            awayStats.losses++;
          } else if (homeScore < awayScore) {
            awayStats.wins++;
            awayStats.points += 3;
            homeStats.losses++;
          } else {
            homeStats.draws++;
            homeStats.points += 1;
            awayStats.draws++;
            awayStats.points += 1;
          }
        }
      }
    });

    // Convertir a array y ordenar
    const standings = Array.from(teamStats.values());
    
    // Ordenar por: puntos (desc), diferencia de goles (desc), goles a favor (desc)
    standings.sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points;
      }
      if (b.goalDifference !== a.goalDifference) {
        return b.goalDifference - a.goalDifference;
      }
      return b.goalsFor - a.goalsFor;
    });

    return standings;
  }

  private findTeamInMatches(teamId: string, matches: Match[]): Team | null {
    for (const match of matches) {
      if (match.homeTeam.id === teamId) {
        return match.homeTeam;
      }
      if (match.awayTeam.id === teamId) {
        return match.awayTeam;
      }
    }
    return null;
  }
}

