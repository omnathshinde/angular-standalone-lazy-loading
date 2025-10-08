import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'master',
    loadChildren: () => import('./master/master-routing.module').then(m => m.routes)
  },
  {
    path: 'transaction',
    loadChildren: () => import('./transaction/transaction-routing.module').then(m => m.routes)
  },
  {
    path: 'report',
    loadChildren: () => import('./report/report-routing.module').then(m => m.routes)
  },
  {
    path: '',
    redirectTo: 'master/user',
    pathMatch: 'full'
  }
];
