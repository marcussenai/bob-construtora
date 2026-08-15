import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'obras/nova',
    loadComponent: () =>
      import('./features/obras/nova-obra/nova-obra').then(m => m.NovaObraComponent)
  },
  {
    path: 'obras/:id',
    loadComponent: () =>
      import('./features/detalhes-obra/detalhes-obra').then(m => m.DetalhesObraComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
