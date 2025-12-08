import { Component, inject, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { GroupService } from '../../services/group.service';

@Component({
  selector: 'app-join-group',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    MessageModule
  ],
  templateUrl: './join-group.component.html',
  styleUrl: './join-group.component.css'
})
export class JoinGroupComponent {
  visible = signal<boolean>(false);
  groupName = signal<string>('');
  password = signal<string>('');
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  success = signal<boolean>(false);
  onJoinSuccess = output<void>();

  private groupService = inject(GroupService);

  showDialog(): void {
    this.visible.set(true);
    this.resetForm();
  }

  hideDialog(): void {
    this.visible.set(false);
    this.resetForm();
  }

  resetForm(): void {
    this.groupName.set('');
    this.password.set('');
    this.error.set(null);
    this.success.set(false);
    this.loading.set(false);
  }

  joinGroup(): void {
    if (!this.groupName().trim() || !this.password().trim()) {
      this.error.set('Por favor completa todos los campos');
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    this.groupService.joinGroup({
      groupName: this.groupName().trim(),
      password: this.password()
    }).subscribe({
      next: (response) => {
        if (response.success) {
          this.success.set(true);
          this.error.set(null);
          // Emitir evento de éxito
          this.onJoinSuccess.emit();
          // Cerrar el diálogo después de un breve delay
          setTimeout(() => {
            this.hideDialog();
          }, 1500);
        } else {
          this.error.set(response.message || 'Error al unirse al grupo');
          this.loading.set(false);
        }
      },
      error: (err) => {
        console.error('Error joining group:', err);
        this.error.set(err.error?.message || 'Error al conectar con el servidor');
        this.loading.set(false);
      }
    });
  }
}

