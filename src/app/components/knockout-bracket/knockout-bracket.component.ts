import { Component, input, output, computed } from '@angular/core';
import { Match, Phase } from '../../models';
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

  phases = PHASES.filter(p => p.id !== 'group');

  groupedMatches = computed(() => {
    const grouped = new Map<Phase, Map<string, Match[]>>();
    
    this.matches().forEach(match => {
      if (!grouped.has(match.phase)) {
        grouped.set(match.phase, new Map());
      }
      
      const phaseMap = grouped.get(match.phase)!;
      const roundKey = match.round || match.phase;
      
      if (!phaseMap.has(roundKey)) {
        phaseMap.set(roundKey, []);
      }
      
      phaseMap.get(roundKey)!.push(match);
    });

    // Ordenar partidos por número de partido dentro de cada ronda
    grouped.forEach(phaseMap => {
      phaseMap.forEach(matches => {
        matches.sort((a, b) => a.matchNumber - b.matchNumber);
      });
    });

    return grouped;
  });

  constructor(public worldCupService: WorldCupService) {}

  handleViewDetails(match: Match): void {
    this.onViewDetails.emit(match);
  }

  getPhaseMatches(phase: Phase): Match[] {
    return this.matches().filter(m => m.phase === phase);
  }

  getRoundMatches(phase: Phase, round: string): Match[] {
    const phaseMap = this.groupedMatches().get(phase);
    if (!phaseMap) return [];
    return phaseMap.get(round) || [];
  }

  getPhaseDisplayName(phase: Phase): string {
    return PHASES.find(p => p.id === phase)?.displayName || phase;
  }
}

