import { Component, input, output, computed, signal, inject } from '@angular/core';
import { Match, MatchResult } from '../../models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { MessageModule } from 'primeng/message';
import { WorldCupService } from '../../services/worldcup.service';
import { UserMatchService } from '../../services/user-match.service';
import { canBetOnMatch, getBettingDeadlineTime } from '../../utils/match.utils';

@Component({
  selector: 'app-match-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputNumberModule,
    MessageModule
  ],
  templateUrl: './match-dialog.component.html',
  styleUrl: './match-dialog.component.css'
})
export class MatchDialogComponent {
  visible = input<boolean>(false);
  match = input<Match | null>(null);

  visibleChange = output<boolean>();
  betSaved = output<void>();

  homeScore: number | null = null;
  awayScore: number | null = null;
  homePenalties: number | null = null;
  awayPenalties: number | null = null;

  saving = signal<boolean>(false);
  saveError = signal<string | null>(null);

  private userMatchService = inject(UserMatchService);
  
  constructor(public worldCupService: WorldCupService) {}

  canBet = computed(() => {
    const currentMatch = this.match();
    return currentMatch ? canBetOnMatch(currentMatch) : false;
  });

  bettingDeadlineTime = computed(() => {
    const currentMatch = this.match();
    return currentMatch ? getBettingDeadlineTime(currentMatch) : null;
  });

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

    // Validar que se pueda apostar antes de guardar
    if (!canBetOnMatch(currentMatch)) {
      return; // No debería llegar aquí si el botón está deshabilitado, pero por seguridad
    }

    this.saving.set(true);
    this.saveError.set(null);

    // Convertir matchId de string a number
    const matchId = parseInt(currentMatch.id, 10);
    if (isNaN(matchId)) {
      this.saveError.set('ID de partido inválido');
      this.saving.set(false);
      return;
    }

    // Guardar en el backend
    this.userMatchService.saveUserMatchResult({
      matchId: matchId,
      homeScore: this.homeScore ?? undefined,
      awayScore: this.awayScore ?? undefined
    }).subscribe({
      next: (response) => {
        if (response.success) {
          // Actualizar el estado local después de guardar exitosamente
          const result: MatchResult = {
            homeScore: this.homeScore,
            awayScore: this.awayScore,
            homePenalties: this.homePenalties ?? undefined,
            awayPenalties: this.awayPenalties ?? undefined
          };
          this.worldCupService.updateMatchResult(currentMatch.id, result);
          this.betSaved.emit(); // Notificar que se guardó una apuesta
          this.onHide();
        } else {
          this.saveError.set(response.message || 'Error al guardar la apuesta');
        }
        this.saving.set(false);
      },
      error: (err) => {
        console.error('Error saving match result:', err);
        this.saveError.set(err.error?.message || 'Error al conectar con el servidor');
        this.saving.set(false);
      }
    });
  }
}

