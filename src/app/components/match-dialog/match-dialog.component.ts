import { Component, input, output } from '@angular/core';
import { Match, MatchResult } from '../../models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { WorldCupService } from '../../services/worldcup.service';

@Component({
  selector: 'app-match-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputNumberModule
  ],
  templateUrl: './match-dialog.component.html',
  styleUrl: './match-dialog.component.css'
})
export class MatchDialogComponent {
  visible = input<boolean>(false);
  match = input<Match | null>(null);

  visibleChange = output<boolean>();

  homeScore: number | null = null;
  awayScore: number | null = null;
  homePenalties: number | null = null;
  awayPenalties: number | null = null;

  constructor(public worldCupService: WorldCupService) {}

  onHide(): void {
    this.visibleChange.emit(false);
  }

  onShow(): void {
    const currentMatch = this.match();
    if (currentMatch?.result) {
      this.homeScore = currentMatch.result.homeScore;
      this.awayScore = currentMatch.result.awayScore;
      this.homePenalties = currentMatch.result.homePenalties ?? null;
      this.awayPenalties = currentMatch.result.awayPenalties ?? null;
    } else {
      this.homeScore = null;
      this.awayScore = null;
      this.homePenalties = null;
      this.awayPenalties = null;
    }
  }

  saveResult(): void {
    const currentMatch = this.match();
    if (!currentMatch) return;

    const result: MatchResult = {
      homeScore: this.homeScore,
      awayScore: this.awayScore,
      homePenalties: this.homePenalties ?? undefined,
      awayPenalties: this.awayPenalties ?? undefined
    };

    this.worldCupService.updateMatchResult(currentMatch.id, result);
    this.onHide();
  }
}

