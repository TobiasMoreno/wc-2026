import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { WorldcupPageComponent } from '../../components/worldcup-page/worldcup-page.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule,
    CardModule,
    WorldcupPageComponent
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent {
}
