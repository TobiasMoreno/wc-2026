import { Component, signal, computed, OnInit, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { Match, Phase } from '../../models';
import { MatchService } from '../../services/match.service';
import { UserMatchService } from '../../services/user-match.service';
import { FiltersPanelComponent } from '../filters-panel/filters-panel.component';
import { GroupListComponent } from '../group-list/group-list.component';
import { KnockoutBracketComponent } from '../knockout-bracket/knockout-bracket.component';
import { MatchDialogComponent } from '../match-dialog/match-dialog.component';
import { MatchCardComponent } from "../match-card/match-card.component";
import { UserBetCardComponent } from '../user-bet-card/user-bet-card.component';
import { RankingComponent } from '../ranking/ranking.component';
import { UserBetsComponent } from '../user-bets/user-bets.component';
import { GroupStandingsComponent } from '../group-standings/group-standings.component';
import { AdminMatchResultDialogComponent } from '../admin-match-result-dialog/admin-match-result-dialog.component';
import { HeaderService } from '../../services/header.service';
import { mapApiMatchesToMatches, mapApiUserMatchResultsToUserMatchResults } from '../../mappers/match.mapper';
import { UserMatchResult } from '../../models/user-match-result.model';

@Component({
  selector: 'app-worldcup-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TabsModule,
    ButtonModule,
    ProgressSpinnerModule,
    MessageModule,
    FiltersPanelComponent,
    GroupListComponent,
    KnockoutBracketComponent,
    MatchDialogComponent,
    MatchCardComponent,
    RankingComponent,
    UserBetsComponent,
    GroupStandingsComponent,
    AdminMatchResultDialogComponent
],
  templateUrl: './worldcup-page.component.html',
  styleUrl: './worldcup-page.component.css'
})
export class WorldcupPageComponent implements OnInit {
  private matchService = inject(MatchService);
  private userMatchService = inject(UserMatchService);
  private headerService = inject(HeaderService);

  // Estados
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  searchQuery = signal<string>('');
  filtersVisible = signal<boolean>(false);
  selectedMatch = signal<Match | null>(null);
  dialogVisible = signal<boolean>(false);
  adminResultDialogVisible = signal<boolean>(false);
  selectedMatchForEdit = signal<Match | null>(null);
  
  viewMode = signal<'accordion' | 'bracket'>('accordion');

  // Partidos cargados del backend
  allMatches = signal<Match[]>([]);

  // Apuestas del usuario
  userBets = signal<UserMatchResult[]>([]);
  loadingBets = signal<boolean>(false);
  betsError = signal<string | null>(null);

  // Filtros activos
  activeFilters = signal<{
    team: string | null;
    stadium: string | null;
    city: string | null;
    phase: Phase | null;
  }>({
    team: null,
    stadium: null,
    city: null,
    phase: null
  });

  // Partidos filtrados
  filteredMatches = computed(() => {
    let matches = this.allMatches();
    const filters = this.activeFilters();
    const query = this.searchQuery().toLowerCase();

    // Filtro por búsqueda
    if (query) {
      matches = matches.filter(m => 
        m.homeTeam.name.toLowerCase().includes(query) ||
        m.awayTeam.name.toLowerCase().includes(query) ||
        m.stadium.name.toLowerCase().includes(query) ||
        m.stadium.city.toLowerCase().includes(query) ||
        (m.group && m.group.toLowerCase().includes(query)) ||
        (m.round && m.round.toLowerCase().includes(query))
      );
    }

    // Filtro por equipo
    if (filters.team) {
      matches = matches.filter(
        m => m.homeTeam.id === filters.team || m.awayTeam.id === filters.team
      );
    }

    // Filtro por estadio
    if (filters.stadium) {
      matches = matches.filter(m => m.stadium.id === filters.stadium);
    }

    // Filtro por ciudad
    if (filters.city) {
      matches = matches.filter(m => 
        m.stadium.city.toLowerCase() === filters.city!.toLowerCase()
      );
    }

    // Filtro por fase
    if (filters.phase) {
      matches = matches.filter(m => m.phase === filters.phase);
    }

    return matches;
  });

  // Separar partidos de grupo y eliminatorios
  groupMatches = computed(() => {
    const matches = this.filteredMatches().filter(m => m.phase === 'group');
    return matches;
  });

  knockoutMatches = computed(() => {
    const matches = this.filteredMatches().filter(m => m.phase !== 'group');
    return matches;
  });

  constructor() {
    // Escuchar cambios de búsqueda desde el header
    effect(() => {
      const query = this.headerService.searchQuery();
      this.searchQuery.set(query);
    });

    // Escuchar cambios de filtros desde el header
    effect(() => {
      const visible = this.headerService.filtersVisible();
      this.filtersVisible.set(visible);
    });
  }

  ngOnInit(): void {
    this.loadMatches();
    this.loadUserBets();
  }

  loadMatches(): void {
    this.loading.set(true);
    this.error.set(null);

    this.matchService.getMatches().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const matches = mapApiMatchesToMatches(response.data);
          this.allMatches.set(matches);
        } else {
          this.error.set(response.message || 'Error al cargar los partidos');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading matches:', err);
        this.error.set(err.error?.message || 'Error al conectar con el servidor');
        this.loading.set(false);
      }
    });
  }

  onFiltersToggle(): void {
    this.filtersVisible.set(!this.filtersVisible());
    this.headerService.setFiltersVisible(this.filtersVisible());
  }

  onFiltersChange(filters: {
    team: string | null;
    stadium: string | null;
    city: string | null;
    phase: Phase | null;
  }): void {
    this.activeFilters.set(filters);
  }

  onViewMatchDetails(match: Match): void {
    this.selectedMatch.set(match);
    this.dialogVisible.set(true);
  }

  onDialogVisibilityChange(visible: boolean): void {
    this.dialogVisible.set(visible);
    if (!visible) {
      this.selectedMatch.set(null);
    }
  }

  toggleViewMode(): void {
    this.viewMode.set(this.viewMode() === 'accordion' ? 'bracket' : 'accordion');
  }

  loadUserBets(): void {
    this.loadingBets.set(true);
    this.betsError.set(null);

    this.userMatchService.getUserMatchResults().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const userBets = mapApiUserMatchResultsToUserMatchResults(response.data);
          this.userBets.set(userBets);
        } else {
          this.betsError.set(response.message || 'Error al cargar las apuestas');
        }
        this.loadingBets.set(false);
      },
      error: (err) => {
        console.error('Error loading user bets:', err);
        // No mostrar error si es 401 (no autenticado) o 403 (no autorizado)
        if (err.status !== 401 && err.status !== 403) {
          this.betsError.set(err.error?.message || 'Error al conectar con el servidor');
        }
        this.loadingBets.set(false);
      }
    });
  }

  onViewBetDetails(userBet: UserMatchResult): void {
    this.selectedMatch.set(userBet.match);
    this.dialogVisible.set(true);
  }

  onBetSaved(): void {
    // Recargar apuestas después de guardar una nueva
    this.loadUserBets();
  }

  onEditResult(match: Match): void {
    this.selectedMatchForEdit.set(match);
    this.adminResultDialogVisible.set(true);
  }

  onResultUpdated(): void {
    // Recargar partidos después de actualizar un resultado
    this.loadMatches();
    // También recargar apuestas por si cambió algún puntaje
    this.loadUserBets();
  }
}

