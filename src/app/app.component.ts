import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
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
    <router-outlet />
  `
})
export class AppComponent impleimport { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  template: `
    <h1>Standalone Lazy Routing</h1>
    <nav>
      <ul>
        <li><a routerLink="/master/user">Master → User</a></li>
        <li><a routerLink="/master/role">Master → Role</a></li>
        <li><a routerLink="/transaction/create">Transaction → Create</a></li>
        <li><a routerLink="/transaction/update">Transaction → Update</a></li>
        <li><a routerLink="/report/create">Report → Create</a></li>
        <li><a routerLink="/report/update">Report → Update</a></li>
      </ul>
    </nav>
    <router-outlet />
  `
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    const splash = document.getElementById('splash-screen');
    if (splash) {
      splash.style.display = 'none';
    }
  }
}ments OnInit {
  ngOnInit(): void {
    const splash = document.getElementById('splash-screen');
    if (splash) {
      splash.style.display = 'none';
    }
  }

}
