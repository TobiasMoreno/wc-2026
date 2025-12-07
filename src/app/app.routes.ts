import { Routes } from '@angular/router';
import { WorldcupPageComponent } from './components/worldcup-page/worldcup-page.component';

export const routes: Routes = [
  {
    path: '',
    component: WorldcupPageComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
