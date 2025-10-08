Here’s a **step-by-step CLI-based guide** to generate your desired **lazy-loaded modular structure** using **standalone components** in Angular 17+.

---

## ✅ Final Output Structure:

You'll end up with lazy-loaded routes like:

```
/master/user
/master/role
/transaction/create
/transaction/update
/report/create
/report/update
```

---

## 🛠️ Step-by-Step Angular CLI Commands

---

### ✅ 1. Create Angular Project

```bash
ng new standalone-lazy-app --routing --standalone
cd standalone-lazy-app
```

> ✅ `--standalone` ensures you don't generate `AppModule`, only `AppComponent`.

---

### ✅ 2. Generate Feature Modules

```bash
ng g module master --routing
ng g module transaction --routing
ng g module report --routing
```

---

### ✅ 3. Generate Standalone Components in Each Module

#### Master

```bash
ng g component master/user --standalone
ng g component master/role --standalone
```

#### Transaction

```bash
ng g component transaction/create --standalone
ng g component transaction/update --standalone
```

#### Report

```bash
ng g component report/create --standalone
ng g component report/update --standalone
```

---

### ✅ 4. Edit Feature Routing Files

#### `master/master-routing.module.ts`

```ts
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
```

#### `transaction/transaction-routing.module.ts`

```ts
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
```

#### `report/report-routing.module.ts`

```ts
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
```

> 💡 Don't forget to **export** these `routes` from each routing file.

---

### ✅ 5. Add Lazy Loading in `app.routes.ts`

```ts
import { Routes } from '@angular/router';

export const appRoutes: Routes = [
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
```

---

### ✅ 6. Add Navigation in `app.component.ts`

```ts
@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterModule],
  template: `
    <h1>Standalone Lazy Routing</h1>
    <nav>
      <a routerLink="/master/user">Master → User</a> |
      <a routerLink="/master/role">Master → Role</a> |
      <a routerLink="/transaction/create">Transaction → Create</a> |
      <a routerLink="/transaction/update">Transaction → Update</a> |
      <a routerLink="/report/create">Report → Create</a> |
      <a routerLink="/report/update">Report → Update</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
```

---

### ✅ 7. Run it 🚀

```bash
ng serve
```

---

## ✅ Confirmed URL Routes

* `/master/user`
* `/master/role`
* `/transaction/create`
* `/transaction/update`
* `/report/create`
* `/report/update`

---

Would you like me to generate this as a ready-to-clone GitHub repo or downloadable zip?
