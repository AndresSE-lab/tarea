export const routes = [
  {
    path: '',
    redirectTo: 'registro',
    pathMatch: 'full' as const
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.page').then(m => m.RegistroPage)
  }
];