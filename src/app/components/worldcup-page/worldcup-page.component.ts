import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TabViewModule } from 'primeng/tabview';
import { ButtonModule } from 'primeng/button';
import { Match, Phase } from '../../models';
import { WorldCupService } from '../../services/worldcup.service';
import { HeaderComponent } from '../header/header.component';
import { FiltersPanelComponent } from '../filters-panel/filters-panel.component';
import { GroupListComponent } from '../group-list/group-list.component';
import { KnockoutBracketComponent } from '../knockout-bracket/knockout-bracket.component';
import { MatchDialogComponent } from '../match-dialog/match-dialog.component';
import { MatchCardComponent } from "../match-card/match-card.component";

@Component({
  selector: 'app-worldcup-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TabViewModule,
    ButtonModule,
    HeaderComponent,
    FiltersPanelComponent,
    GroupListComponent,
    KnockoutBracketComponent,
    MatchDialogComponent,
    MatchCardComponent
],
  templateUrl: './worldcup-page.component.html',
  styleUrl: './worldcup-page.component.css'
})
export class WorldcupPageComponent implements OnInit {
  searchQuery = signal<string>('');
  filtersVisible = signal<boolean>(false);
  selectedMatch = signal<Match | null>(null);
  dialogVisible = signal<boolean>(false);
  
  viewMode = signal<'accordion' | 'bracket'>('accordion');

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
    let matches = this.worldCupService.getAllMatches();
    const filters = this.activeFilters();
    const query = this.searchQuery().toLowerCase();

    // Filtro por búsqueda
    if (query) {
      const searchResults = this.worldCupService.search(query);
      const matchIds = new Set(searchResults.matches.map(m => m.id));
      matches = matches.filter(m => matchIds.has(m.id));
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
  groupMatches = computed(() => 
    this.filteredMatches().filter(m => m.phase === 'group')
  );

  knockoutMatches = computed(() => 
    this.filteredMatches().filter(m => m.phase !== 'group')
  );

  constructor(public worldCupService: WorldCupService) {}

  ngOnInit(): void {
    // Inicialización si es necesaria
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  onFiltersToggle(): void {
    this.filtersVisible.set(!this.filtersVisible());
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
}

