import { Component, input, output, computed, signal, effect } from '@angular/core';
import { Match, Phase, Team } from '../../models';
import { Stadium } from '../../models/stadium.model';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { PanelModule } from 'primeng/panel';
import { MatchCardComponent } from '../match-card/match-card.component';
import { PHASES } from '../../models/phase.model';
import { WorldCupService } from '../../services/worldcup.service';

@Component({
  selector: 'app-knockout-bracket',
  standalone: true,
  imports: [CommonModule, AccordionModule, PanelModule, MatchCardComponent],
  templateUrl: './knockout-bracket.component.html',
  styleUrl: './knockout-bracket.component.css'
})
export class KnockoutBracketComponent {
  matches = input.required<Match[]>();
  viewMode = input<'accordion' | 'bracket'>('accordion');
  onViewDetails = output<Match>();
  onEditResult = output<Match>();

  phases = PHASES.filter(p => p.id !== 'group');
  
  // Fase actualmente seleccionada para navegación
  selectedPhase = signal<Phase | null>(null);
  
  // Fases disponibles para navegación (solo las que tienen partidos)
  availablePhases = computed(() => {
    const phasesWithMatches: Phase[] = [];
    this.phases.forEach(phase => {
      if (this.getPhaseMatches(phase.id).length > 0) {
        phasesWithMatches.push(phase.id);
      }
    });
    return phasesWithMatches;
  });
  
  constructor(public worldCupService: WorldCupService) {
    // Inicializar con la primera fase disponible cuando haya fases disponibles
    effect(() => {
      const available = this.availablePhases();
      if (available.length > 0 && !this.selectedPhase()) {
        this.selectedPhase.set(available[0]);
      }
    });
  }

  // Equipo placeholder para partidos aún no definidos
  private readonly placeholderTeam: Team = {
    id: 'placeholder',
    name: 'Por definir',
    code: 'TBD',
    flag: 'https://flagsapi.com/XX/flat/64.png'
  };

  private readonly placeholderStadium: Stadium = {
    id: 'placeholder',
    name: 'Por definir',
    city: '',
    country: '',
    capacity: 0
  };

  // Generar todos los partidos del bracket completo
  allBracketMatches = computed(() => {
    // Organizar partidos existentes por fase
    const matchesByPhase = new Map<Phase, Match[]>();
    
    this.matches().forEach(match => {
      if (!matchesByPhase.has(match.phase)) {
        matchesByPhase.set(match.phase, []);
      }
      matchesByPhase.get(match.phase)!.push(match);
    });

    // Ordenar partidos por matchNumber dentro de cada fase
    matchesByPhase.forEach(matches => {
      matches.sort((a, b) => a.matchNumber - b.matchNumber);
    });

    const allMatches: Match[] = [];

    // Round of 32: 16 partidos
    const round32Matches = matchesByPhase.get('round-of-32') || [];
    for (let i = 0; i < 16; i++) {
      if (i < round32Matches.length) {
        allMatches.push(round32Matches[i]);
      } else {
        allMatches.push(this.createPlaceholderMatch('round-of-32', 'Round of 32', i + 1));
      }
    }

    // Round of 16: 8 partidos
    const round16Matches = matchesByPhase.get('round-of-16') || [];
    for (let i = 0; i < 8; i++) {
      if (i < round16Matches.length) {
        allMatches.push(round16Matches[i]);
      } else {
        allMatches.push(this.createPlaceholderMatch('round-of-16', 'Round of 16', i + 1));
      }
    }

    // Quarterfinals: 4 partidos
    const quarterMatches = matchesByPhase.get('quarterfinal') || [];
    for (let i = 0; i < 4; i++) {
      if (i < quarterMatches.length) {
        allMatches.push(quarterMatches[i]);
      } else {
        allMatches.push(this.createPlaceholderMatch('quarterfinal', 'Quarterfinal', i + 1));
      }
    }

    // Semifinals: 2 partidos
    const semiMatches = matchesByPhase.get('semifinal') || [];
    for (let i = 0; i < 2; i++) {
      if (i < semiMatches.length) {
        allMatches.push(semiMatches[i]);
      } else {
        allMatches.push(this.createPlaceholderMatch('semifinal', 'Semifinal', i + 1));
      }
    }

    // Third Place: 1 partido
    const thirdPlaceMatches = matchesByPhase.get('third-place') || [];
    if (thirdPlaceMatches.length > 0) {
      allMatches.push(thirdPlaceMatches[0]);
    } else {
      allMatches.push(this.createPlaceholderMatch('third-place', 'Third Place', 1));
    }

    // Final: 1 partido
    const finalMatches = matchesByPhase.get('final') || [];
    if (finalMatches.length > 0) {
      allMatches.push(finalMatches[0]);
    } else {
      allMatches.push(this.createPlaceholderMatch('final', 'Final', 1));
    }

    return allMatches;
  });


  private createPlaceholderMatch(phase: Phase, round: string, matchNumber: number): Match {
    const baseDate = new Date(2026, 6, 28, 16, 0); // 28 de junio de 2026 como fecha base
    const daysOffset = matchNumber * 2; // Espaciar partidos
    
    return {
      id: `${phase}-${matchNumber}`,
      phase: phase,
      round: round,
      matchNumber: matchNumber,
      homeTeam: this.placeholderTeam,
      awayTeam: this.placeholderTeam,
      stadium: this.placeholderStadium,
      dateTime: new Date(baseDate.getTime() + daysOffset * 24 * 60 * 60 * 1000),
      status: 'scheduled'
    };
  }

  handleViewDetails(match: Match): void {
    // Solo permitir ver detalles si el partido tiene equipos reales
    if (match.homeTeam.name !== 'Por definir' && match.awayTeam.name !== 'Por definir') {
      this.onViewDetails.emit(match);
    }
  }

  handleEditResult(match: Match): void {
    this.onEditResult.emit(match);
  }

  getPhaseMatches(phase: Phase): Match[] {
    return this.allBracketMatches().filter(m => m.phase === phase);
  }

  getRoundMatches(phase: Phase, round: string): Match[] {
    return this.allBracketMatches().filter(m => m.phase === phase && (m.round || m.phase) === round);
  }

  getPhaseDisplayName(phase: Phase): string {
    return PHASES.find(p => p.id === phase)?.displayName || phase;
  }

  isPlaceholder(match: Match): boolean {
    return match.homeTeam.name === 'Por definir' || match.awayTeam.name === 'Por definir';
  }

  // Navegar a una fase específica
  navigateToPhase(phase: Phase): void {
    this.selectedPhase.set(phase);
  }

  // Obtener el nombre de visualización de la fase
  getPhaseNavName(phase: Phase): string {
    const phaseInfo = PHASES.find(p => p.id === phase);
    if (!phaseInfo) return phase;
    
    // Nombres personalizados para la navegación
    const navNames: Record<Phase, string> = {
      'group': 'Fase de Grupos',
      'round-of-32': 'Eliminatoria de 32',
      'round-of-16': 'Octavos de final',
      'quarterfinal': 'Cuartos de final',
      'semifinal': 'Semifinal',
      'third-place': 'Tercer Puesto',
      'final': 'Final'
    };
    
    return navNames[phase] || phaseInfo.displayName;
  }

  // Obtener la fase anterior
  getPreviousPhase(): Phase | null {
    const available = this.availablePhases();
    const current = this.selectedPhase();
    if (!current) return null;
    
    const currentIndex = available.indexOf(current);
    if (currentIndex > 0) {
      return available[currentIndex - 1];
    }
    return null;
  }

  // Obtener la fase siguiente
  getNextPhase(): Phase | null {
    const available = this.availablePhases();
    const current = this.selectedPhase();
    if (!current) return null;
    
    const currentIndex = available.indexOf(current);
    if (currentIndex < available.length - 1) {
      return available[currentIndex + 1];
    }
    return null;
  }

  // Navegar a la fase anterior
  navigatePrevious(): void {
    const previous = this.getPreviousPhase();
    if (previous) {
      this.navigateToPhase(previous);
    }
  }

  // Navegar a la fase siguiente
  navigateNext(): void {
    const next = this.getNextPhase();
    if (next) {
      this.navigateToPhase(next);
    }
  }

  // Verificar si una fase está seleccionada
  isPhaseSelected(phase: Phase): boolean {
    return this.selectedPhase() === phase;
  }
}


