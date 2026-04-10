import { Component, signal } from '@angular/core';
import { BankDashboardComponent } from './bank-dashboard/bank-dashboard';

@Component({
  selector: 'app-root',
  imports: [BankDashboardComponent],
  template: '<app-bank-dashboard/>',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bank-account');
}
