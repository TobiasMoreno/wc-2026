import { Component, input, output, inject } from '@angular/core';
import { Match } from '../../models';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { WorldCupService } from '../../services/worldcup.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-match-card',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  templateUrl: './match-card.component.html',
  styleUrl: './match-card.component.css'
})
export class MatchCardComponent {
  match = input.required<Match>();
  showDetails = input<boolean>(true);
  
  onViewDetails = output<Match>();
  onEditResult = output<Match>();

  private authService = inject(AuthService);
  
  constructor(public worldCupService: WorldCupService) {}

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  handleEditResult(): void {
    this.onEditResult.emit(this.match());
  }

  handleViewDetails(): void {
    this.onViewDetails.emit(this.match());
  }

  getMatchStatusClass(): string {
    const status = this.match().status;
    switch (status) {
      case 'finished':
        return 'text-green-600';
      case 'live':
        return 'text-red-600 animate-pulse';
      default:
        return 'text-gray-600';
    }
  }

  getScoreDisplay(): string {
    const result = this.match().result;
    if (!result || result.homeScore === null || result.awayScore === null) {
      return 'VS';
    }
    return `${result.homeScore} - ${result.awayScore}`;
  }
}

