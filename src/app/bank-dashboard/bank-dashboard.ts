import { Component, OnInit, signal, inject } from '@angular/core';
import { AccountDetailsComponent } from '../account-details/account-details';
import { CurrencyFormatPipe } from '../pipes/currency-format.pipe';
import { AccountStatusDirective } from '../directives/account-status.directive';
import { BankAccount, MOCK_ACCOUNTS } from '../mock-data';
import { LOGGED_IN_USER } from '../tokens/user.token';
import { DASHBOARD_THEME } from '../tokens/theme.token';
import { NetWorthCalculator } from '../services/net-worth.service';

@Component({
  selector: 'app-bank-dashboard',
  standalone: true,
  imports: [AccountDetailsComponent, CurrencyFormatPipe, AccountStatusDirective],
  templateUrl: './bank-dashboard.html',
  styleUrl: './bank-dashboard.css',
})
export class BankDashboardComponent implements OnInit {
  // useValue — injected as a plain object via InjectionToken
  currentUser = inject(LOGGED_IN_USER);

  // useClass — injected via abstract token, resolves to NetWorthService
  netWorth = inject(NetWorthCalculator);

  // useFactory — injected as the object returned by themeFactory()
  theme = inject(DASHBOARD_THEME);

  bankAccounts: BankAccount[] = MOCK_ACCOUNTS;
  selectedAccount: BankAccount | null = null;
  isLoaded = signal(false);

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoaded.set(true);
    }, 2000);
  }

  openAccount(account: BankAccount): void {
    if (account.active) {
      this.selectedAccount = account;
    }
  }

  updateBalance(updatedBalance: number): void {
    if (this.selectedAccount) {
      this.selectedAccount.balance = updatedBalance;
    }
  }
}
