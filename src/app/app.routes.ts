import { Routes } from '@angular/router';
import { LoginComponent } from './layout/login/login.component';
import { BodyComponent } from './layout/body/body.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: BodyComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'materials/iron', loadComponent: () => import('./main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'materials/cement', loadComponent: () => import('./main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'materials/bricks', loadComponent: () => import('./main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'materials/stone', loadComponent: () => import('./main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) }
    ]
  }
];
