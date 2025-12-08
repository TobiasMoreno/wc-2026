import { Component, input, output, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserMatchResult } from '../../models/user-match-result.model';
import { Phase } from '../../models/phase.model';
import { PHASES } from '../../models/phase.model';
import { UserBetCardComponent } from '../user-bet-card/user-bet-card.component';
import { AccordionModule } from 'primeng/accordion';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { PaginatorModule } from 'primeng/paginator';
import { BadgeModule } from 'primeng/badge';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-user-bets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    UserBetCardComponent,
    AccordionModule,
    InputTextModule,
    ButtonModule,
    SelectModule,
    PaginatorModule,
    BadgeModule,
    ProgressSpinnerModule,
    MessageModule
  ],
  templateUrl: './user-bets.component.html',
  styleUrl: './user-bets.component.css'
})
export class UserBetsComponent implements OnInit {
  userBets = input.required<UserMatchResult[]>();
  loading = input<boolean>(false);
  error = input<string | null>(null);
  
  onViewDetails = output<UserMatchResult>();
  onRetry = output<void>();

  // Estados de búsqueda y filtros
  searchQuery = signal<string>('');
  selectedPhase = signal<Phase | null>(null);
  selectedStatus = signal<'all' | 'scheduled' | 'finished' | 'correct' | 'incorrect'>('all');
  
  // Paginación
  currentPage = signal<number>(0);
  itemsPerPage = signal<number>(20); // 20 items por página por defecto
  
  // Opciones para filtros
  phaseOptions = PHASES.map(p => ({ label: p.displayName, value: p.id }));
  statusOptions = [
    { label: 'Todas', value: 'all' },
    { label: 'Programadas', value: 'scheduled' },
    { label: 'Finalizadas', value: 'finished' },
    { label: 'Acertadas', value: 'correct' },
    { label: 'Incorrectas', value: 'incorrect' }
  ];

  // Apuestas filtradas
  filteredBets = computed(() => {
    let bets = [...this.userBets()];
    
    // Filtro por búsqueda
    if (this.searchQuery().trim()) {
      const query = this.searchQuery().toLowerCase();
      bets = bets.filter(bet => 
        bet.match.homeTeam.name.toLowerCase().includes(query) ||
        bet.match.awayTeam.name.toLowerCase().includes(query) ||
        bet.match.stadium.name.toLowerCase().includes(query) ||
        bet.match.stadium.city.toLowerCase().includes(query)
      );
    }
    
    // Filtro por fase
    const phaseFilter = this.selectedPhase();
    if (phaseFilter) {
      bets = bets.filter(bet => bet.match.phase === phaseFilter);
    }
    
    // Filtro por estado
    const statusFilter = this.selectedStatus();
    if (statusFilter !== 'all') {
      bets = bets.filter(bet => {
        switch (statusFilter) {
          case 'scheduled':
            return bet.match.status === 'scheduled';
          case 'finished':
            return bet.match.status === 'finished';
          case 'correct':
            return bet.match.status === 'finished' && this.isBetCorrect(bet);
          case 'incorrect':
            return bet.match.status === 'finished' && !this.isBetCorrect(bet);
          default:
            return true;
        }
      });
    }
    
    return bets;
  });

  // Determinar si debe mostrar paginación
  shouldPaginate = computed(() => {
    return this.filteredBets().length > this.itemsPerPage();
  });

  // Aplicar paginación a las apuestas antes de agrupar
  groupedBets = computed(() => {
    let bets = this.filteredBets();
    
    // Aplicar paginación si es necesario
    if (this.shouldPaginate()) {
      const start = this.currentPage() * this.itemsPerPage();
      const end = start + this.itemsPerPage();
      bets = bets.slice(start, end);
    }

    const grouped = new Map<Phase, UserMatchResult[]>();
    
    bets.forEach(bet => {
      const phase = bet.match.phase;
      if (!grouped.has(phase)) {
        grouped.set(phase, []);
      }
      grouped.get(phase)!.push(bet);
    });
    
    // Ordenar dentro de cada fase por fecha
    grouped.forEach(bets => {
      bets.sort((a, b) => a.match.dateTime.getTime() - b.match.dateTime.getTime());
    });
    
    // Convertir a array para usar en el template
    return Array.from(grouped.entries()).map(([phase, bets]) => ({
      phase,
      bets
    })).sort((a, b) => {
      const phaseA = PHASES.find(p => p.id === a.phase)?.order || 999;
      const phaseB = PHASES.find(p => p.id === b.phase)?.order || 999;
      return phaseA - phaseB;
    });
  });

  // Estadísticas
  stats = computed(() => {
    const bets = this.userBets();
    const finished = bets.filter(b => b.match.status === 'finished');
    const correct = finished.filter(b => this.isBetCorrect(b));
    
    return {
      total: bets.length,
      finished: finished.length,
      correct: correct.length,
      incorrect: finished.length - correct.length,
      pending: bets.length - finished.length
    };
  });

  ngOnInit(): void {
    // Resetear página cuando cambian los filtros
    this.currentPage.set(0);
  }

  onSearchChange(): void {
    this.currentPage.set(0);
  }

  onPhaseChange(): void {
    this.currentPage.set(0);
  }

  onStatusChange(): void {
    this.currentPage.set(0);
  }

  onPageChange(event: any): void {
    this.currentPage.set(event.page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.selectedPhase.set(null);
    this.selectedStatus.set('all');
    this.currentPage.set(0);
  }

  isBetCorrect(bet: UserMatchResult): boolean {
    if (bet.match.status !== 'finished' || !bet.match.result) {
      return false;
    }
    
    const result = bet.match.result;
    let actualResult: 'HOME_WIN' | 'DRAW' | 'AWAY_WIN';
    
    if (result.homeScore! > result.awayScore!) {
      actualResult = 'HOME_WIN';
    } else if (result.homeScore! < result.awayScore!) {
      actualResult = 'AWAY_WIN';
    } else {
      actualResult = 'DRAW';
    }
    
    return bet.predictedResult === actualResult;
  }

  getPhaseDisplayName(phase: Phase): string {
    return PHASES.find(p => p.id === phase)?.displayName || phase;
  }

  getTotalPages(): number {
    return Math.ceil(this.filteredBets().length / this.itemsPerPage());
  }
}

