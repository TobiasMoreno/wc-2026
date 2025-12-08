import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';
import { UserMatchResult } from '../../models/user-match-result.model';
import { WorldCupService } from '../../services/worldcup.service';

@Component({
  selector: 'app-user-bet-card',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, BadgeModule],
  templateUrl: './user-bet-card.component.html',
  styleUrl: './user-bet-card.component.css'
})
export class UserBetCardComponent {
  userBet = input.required<UserMatchResult>();
  showDetails = input<boolean>(true);
  
  onViewDetails = output<UserMatchResult>();

  constructor(public worldCupService: WorldCupService) {}

  handleViewDetails(): void {
    this.onViewDetails.emit(this.userBet());
  }

  getMatchStatusClass(): string {
    const status = this.userBet().match.status;
    switch (status) {
      case 'finished':
        return 'text-green-600';
      case 'live':
        return 'text-red-600 animate-pulse';
      default:
        return 'text-gray-600';
    }
  }

  getActualScoreDisplay(): string {
    const result = this.userBet().match.result;
    if (!result || result.homeScore === null || result.awayScore === null) {
      return 'VS';
    }
    return `${result.homeScore} - ${result.awayScore}`;
  }

  getUserBetDisplay(): string {
    const bet = this.userBet();
    switch (bet.predictedResult) {
      case 'HOME_WIN':
        return `Gana ${bet.match.homeTeam.name}`;
      case 'AWAY_WIN':
        return `Gana ${bet.match.awayTeam.name}`;
      case 'DRAW':
        return 'Empate';
      default:
        return 'Sin apuesta';
    }
  }

  hasActualResult(): boolean {
    const result = this.userBet().match.result;
    return result !== undefined && 
           result.homeScore !== null && 
           result.awayScore !== null;
  }

  isBetCorrect(): boolean {
    if (!this.hasActualResult()) {
      return false;
    }
    const bet = this.userBet();
    const result = this.userBet().match.result!;
    
    // Determinar el resultado real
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

  getBetStatusBadge(): { label: string; severity: 'success' | 'warn' | 'danger' | 'info' } {
    if (!this.hasActualResult()) {
      return { label: 'Pendiente', severity: 'info' };
    }
    
    if (this.isBetCorrect()) {
      return { label: '¡Acertaste!', severity: 'success' };
    }
    
    return { label: 'Incorrecto', severity: 'danger' };
  }
}

