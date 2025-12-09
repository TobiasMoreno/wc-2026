import { Component, input, output, computed, signal, inject } from '@angular/core';
import { Match } from '../../models';
import { PredictedResult } from '../../models/user-match-result.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { WorldCupService } from '../../services/worldcup.service';
import { UserMatchService } from '../../services/user-match.service';
import { canBetOnMatch, getBettingDeadlineTime, formatBettingDeadlineTime } from '../../utils/match.utils';

@Component({
  selector: 'app-match-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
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

  predictedResult: PredictedResult | null = null;

  saving = signal<boolean>(false);
  saveError = signal<string | null>(null);

  private userMatchService = inject(UserMatchService);
  
  constructor(public worldCupService: WorldCupService) {}

  onVisibleChange(value: boolean): void {
    // Este método se llama cuando PrimeNG cambia el valor de visible
    // Emitimos el cambio al componente padre
    this.visibleChange.emit(value);
  }

  canBet = computed(() => {
    const currentMatch = this.match();
    return currentMatch ? canBetOnMatch(currentMatch) : false;
  });

  hasResult = computed(() => {
    const currentMatch = this.match();
    return currentMatch?.result?.homeScore !== null && currentMatch?.result?.awayScore !== null;
  });

  bettingDisabledMessage = computed(() => {
    if (this.hasResult()) {
      return 'No se puede modificar la apuesta porque el partido ya tiene un resultado final.';
    }
    return 'Las apuestas se cierran 1 hora antes del partido. Ya no es posible realizar apuestas para este partido.';
  });

  bettingDeadlineTime = computed(() => {
    const currentMatch = this.match();
    return currentMatch ? getBettingDeadlineTime(currentMatch) : null;
  });

  formatBettingDeadlineTime(): string {
    const deadlineMs = this.bettingDeadlineTime();
    if (deadlineMs === null) {
      return '0 minutos';
    }
    return formatBettingDeadlineTime(deadlineMs);
  }

  onHide(): void {
    this.visibleChange.emit(false);
  }

  onShow(): void {
    // Cargar la apuesta existente si hay
    const currentMatch = this.match();
    if (currentMatch) {
      const matchId = parseInt(currentMatch.id, 10);
      if (!isNaN(matchId)) {
        this.userMatchService.getUserMatchResultByMatchId(matchId).subscribe({
          next: (response) => {
            if (response.success && response.data) {
              this.predictedResult = response.data.predictedResult;
            } else {
              this.predictedResult = null;
            }
          },
          error: (err) => {
            // Si no hay apuesta (404), está bien, dejar null
            this.predictedResult = null;
          }
        });
      } else {
        this.predictedResult = null;
      }
    }
  }

  selectResult(result: PredictedResult): void {
    if (this.canBet()) {
      this.predictedResult = result;
    }
  }

  saveResult(): void {
    const currentMatch = this.match();
    if (!currentMatch) return;

    // Validar que se pueda apostar antes de guardar
    if (!canBetOnMatch(currentMatch)) {
      return;
    }

    // Validar que se haya seleccionado un resultado
    if (!this.predictedResult) {
      this.saveError.set('Por favor selecciona un resultado');
      return;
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
      predictedResult: this.predictedResult
    }).subscribe({
      next: (response) => {
        if (response.success) {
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

  getResultLabel(result: PredictedResult): string {
    const currentMatch = this.match();
    if (!currentMatch) return '';
    
    switch (result) {
      case 'HOME_WIN':
        return `Gana ${currentMatch.homeTeam.name}`;
      case 'AWAY_WIN':
        return `Gana ${currentMatch.awayTeam.name}`;
      case 'DRAW':
        return 'Empate';
      default:
        return '';
    }
  }

  isResultSelected(result: PredictedResult): boolean {
    return this.predictedResult === result;
  }
}

