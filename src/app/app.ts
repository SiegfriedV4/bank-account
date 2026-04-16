import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <a routerLink="/"              routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
      <a routerLink="/client-portal" routerLinkActive="active">Client Portal</a>
      <a routerLink="/loan-office"   routerLinkActive="active">Loan Office</a>
    </nav>

    <router-outlet />
  `,
  styleUrl: './app.css'
})
export class App {}
