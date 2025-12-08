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
    if (bet.homeScore === null || bet.awayScore === null) {
      return 'Sin apuesta';
    }
    return `${bet.homeScore} - ${bet.awayScore}`;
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
    
    return bet.homeScore === result.homeScore && 
           bet.awayScore === result.awayScore;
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

