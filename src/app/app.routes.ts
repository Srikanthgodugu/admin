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
      { path: 'dashboard', loadComponent: () => import('./layout/main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'projects', loadComponent: () => import('./layout/main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'users', loadComponent: () => import('./layout/main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'settings/general', loadComponent: () => import('./layout/main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'settings/security', loadComponent: () => import('./layout/main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'settings/notifications', loadComponent: () => import('./layout/main-components/dashboard/dashboard.component').then(m => m.DashboardComponent) }
    ]
  }
];
