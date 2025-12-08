import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { GroupService, RankingEntry } from '../../services/group.service';
import { JoinGroupComponent } from '../join-group/join-group.component';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    ProgressSpinnerModule,
    MessageModule,
    JoinGroupComponent
  ],
  templateUrl: './ranking.component.html',
  styleUrl: './ranking.component.css'
})
export class RankingComponent implements OnInit {
  @ViewChild(JoinGroupComponent) joinGroupComponent!: JoinGroupComponent;
  
  ranking = signal<RankingEntry[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  private groupService = inject(GroupService);

  ngOnInit(): void {
    this.loadRanking();
  }

  loadRanking(): void {
    this.loading.set(true);
    this.error.set(null);

    this.groupService.getGroupRanking().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.ranking.set(response.data);
        } else {
          this.error.set(response.message || 'Error al cargar el ranking');
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading ranking:', err);
        // Si es 400 o 404, significa que el usuario no está en un grupo
        if (err.status === 400 || err.status === 404) {
          this.error.set('No estás unido a ningún grupo. Únete a un grupo para ver el ranking.');
        } else {
          this.error.set(err.error?.message || 'Error al conectar con el servidor');
        }
        this.loading.set(false);
      }
    });
  }

  showJoinGroupDialog(): void {
    if (this.joinGroupComponent) {
      this.joinGroupComponent.showDialog();
      // Recargar ranking después de unirse exitosamente
      setTimeout(() => {
        this.loadRanking();
      }, 2000);
    }
  }

  getPositionClass(position: number): string {
    if (position === 1) return 'text-yellow-500';
    if (position === 2) return 'text-gray-400';
    if (position === 3) return 'text-amber-600';
    return 'text-gray-500';
  }

  getPositionIcon(position: number): string {
    if (position === 1) return 'pi pi-trophy text-yellow-500';
    if (position === 2) return 'pi pi-medal text-gray-400';
    if (position === 3) return 'pi pi-medal text-amber-600';
    return '';
  }
}

