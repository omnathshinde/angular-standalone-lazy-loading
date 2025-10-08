import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'create',
    loadComponent: () => import('./create/create.component').then(m => m.CreateComponent)
  },
  {
    path: 'update',
    loadComponent: () => import('./update/update.component').then(m => m.UpdateComponent)
  }
];
