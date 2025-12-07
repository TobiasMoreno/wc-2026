import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarModule } from 'primeng/sidebar';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { WorldCupService } from '../../services/worldcup.service';
import { Phase, PHASES } from '../../models/phase.model';

@Component({
  selector: 'app-filters-panel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SidebarModule,
    DropdownModule,
    ButtonModule
  ],
  templateUrl: './filters-panel.component.html',
  styleUrl: './filters-panel.component.css'
})
export class FiltersPanelComponent {
  visible = input<boolean>(false);
  visibleChange = output<boolean>();

  selectedTeam = signal<string | null>(null);
  selectedStadium = signal<string | null>(null);
  selectedCity = signal<string | null>(null);
  selectedPhase = signal<Phase | null>(null);

  teams = computed(() => this.worldCupService.teams());
  stadiums = computed(() => this.worldCupService.getAllStadiums());
  cities = computed(() => {
    const citySet = new Set<string>();
    this.stadiums().forEach(s => citySet.add(s.city));
    return Array.from(citySet).sort();
  });

  phases = PHASES;

  teamOptions = computed(() => 
    this.teams().map(t => ({ label: t.name, value: t.id }))
  );

  stadiumOptions = computed(() => 
    this.stadiums().map(s => ({ label: `${s.name} - ${s.city}`, value: s.id }))
  );

  cityOptions = computed(() => 
    this.cities().map(c => ({ label: c, value: c }))
  );

  phaseOptions = computed(() => 
    this.phases.map(p => ({ label: p.displayName, value: p.id }))
  );

  filtersChanged = output<{
    team: string | null;
    stadium: string | null;
    city: string | null;
    phase: Phase | null;
  }>();

  constructor(public worldCupService: WorldCupService) {}

  onHide(): void {
    this.visibleChange.emit(false);
  }

  onFilterChange(): void {
    this.filtersChanged.emit({
      team: this.selectedTeam(),
      stadium: this.selectedStadium(),
      city: this.selectedCity(),
      phase: this.selectedPhase()
    });
  }

  clearFilters(): void {
    this.selectedTeam.set(null);
    this.selectedStadium.set(null);
    this.selectedCity.set(null);
    this.selectedPhase.set(null);
    this.onFilterChange();
  }
}

