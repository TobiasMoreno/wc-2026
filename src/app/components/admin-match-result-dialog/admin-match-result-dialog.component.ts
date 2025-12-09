import { Component, input, output, signal, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { MessageModule } from 'primeng/message';
import { Match } from '../../models';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-admin-match-result-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputNumberModule,
    MessageModule
  ],
  templateUrl: './admin-match-result-dialog.component.html',
  styleUrl: './admin-match-result-dialog.component.css'
})
export class AdminMatchResultDialogComponent {
  visible = input<boolean>(false);
  match = input<Match | null>(null);
  
  visibleChange = output<boolean>();
  resultUpdated = output<void>();

  private matchService = inject(MatchService);

  // Variables para el formulario (no signals para compatibilidad con InputNumber)
  homeScore: number | null = null;
  awayScore: number | null = null;
  saving = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor() {
    // Cuando se abre el diálogo, inicializar con los resultados actuales
    effect(() => {
      const currentMatch = this.match();
      const isVisible = this.visible();
      if (currentMatch && isVisible) {
        this.homeScore = currentMatch.result?.homeScore ?? null;
        this.awayScore = currentMatch.result?.awayScore ?? null;
        this.error.set(null);
      }
    });
  }

  onHide(): void {
    this.visibleChange.emit(false);
    this.error.set(null);
  }

  saveResult(): void {
    const currentMatch = this.match();
    if (!currentMatch) {
      return;
    }

    // Validar que ambos valores estén presentes
    if (this.homeScore === null || this.awayScore === null) {
      this.error.set('Por favor ingresa ambos marcadores');
      return;
    }

    // Validar que sean números positivos
    if (this.homeScore < 0 || this.awayScore < 0) {
      this.error.set('Los marcadores deben ser números positivos');
      return;
    }

    this.saving.set(true);
    this.error.set(null);

    // Convertir matchId de string a number
    const matchId = parseInt(currentMatch.id, 10);
    if (isNaN(matchId)) {
      this.error.set('ID de partido inválido');
      this.saving.set(false);
      return;
    }

    // Guardar en el backend
    this.matchService.updateMatchResult(matchId, this.homeScore, this.awayScore).subscribe({
      next: (response) => {
        if (response.success) {
          this.resultUpdated.emit();
          this.onHide();
        } else {
          this.error.set(response.message || 'Error al actualizar el resultado');
        }
        this.saving.set(false);
      },
      error: (err) => {
        console.error('Error updating match result:', err);
        this.error.set(err.error?.message || 'Error al conectar con el servidor');
        this.saving.set(false);
      }
    });
  }
}

