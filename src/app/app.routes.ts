import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent
      },
      // Aquí puedes agregar más rutas protegidas en el futuro
      // {
      //   path: 'dashboard',
      //   component: DashboardComponent,
      //   canActivate: [authGuard]
      // }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
