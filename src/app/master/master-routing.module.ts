import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'user',
    loadComponent: () => import('./user/user.component').then(m => m.UserComponent)
  },
  {
    path: 'role',
    loadComponent: () => import('./role/role.component').then(m => m.RoleComponent)
  }
];
