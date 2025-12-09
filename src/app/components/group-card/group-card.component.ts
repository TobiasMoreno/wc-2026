import { Component, input, output } from '@angular/core';
import { Match } from '../../models';
import { CommonModule } from '@angular/common';
import { MatchCardComponent } from '../match-card/match-card.component';

@Component({
  selector: 'app-group-card',
  standalone: true,
  imports: [CommonModule, MatchCardComponent],
  templateUrl: './group-card.component.html',
  styleUrl: './group-card.component.css'
})
export class GroupCardComponent {
  match = input.required<Match>();
  
  onViewDetails = output<Match>();
  onEditResult = output<Match>();

  handleViewDetails(match: Match): void {
    this.onViewDetails.emit(match);
  }

  handleEditResult(match: Match): void {
    this.onEditResult.emit(match);
  }
}

