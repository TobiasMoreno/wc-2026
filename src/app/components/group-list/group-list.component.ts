import { Component, input, output, computed } from '@angular/core';
import { Match } from '../../models';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { GroupCardComponent } from '../group-card/group-card.component';
import { WorldCupService } from '../../services/worldcup.service';

@Component({
  selector: 'app-group-list',
  standalone: true,
  imports: [CommonModule, AccordionModule, GroupCardComponent],
  templateUrl: './group-list.component.html',
  styleUrl: './group-list.component.css'
})
export class GroupListComponent {
  matches = input.required<Match[]>();
  onViewDetails = output<Match>();

  groups = computed(() => {
    const groupsMap = new Map<string, Match[]>();
    this.matches().forEach(match => {
      if (match.group) {
        if (!groupsMap.has(match.group)) {
          groupsMap.set(match.group, []);
        }
        groupsMap.get(match.group)!.push(match);
      }
    });
    
    // Ordenar los partidos dentro de cada grupo por fecha
    groupsMap.forEach((matches, group) => {
      matches.sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());
    });

    const result = Array.from(groupsMap.entries())
      .map(([group, matches]) => ({ group, matches }))
      .sort((a, b) => a.group.localeCompare(b.group));
    
    console.log('GroupList - Groups created:', result.length, result.map(g => g.group));
    
    return result;
  });

  constructor(public worldCupService: WorldCupService) {}

  handleViewDetails(match: Match): void {
    this.onViewDetails.emit(match);
  }
}

