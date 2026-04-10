import { Component, OnInit, signal } from '@angular/core';
import { AccountDetailsComponent } from '../account-details/account-details';
import { CurrencyFormatPipe } from '../pipes/currency-format.pipe';
import { AccountStatusDirective } from '../directives/account-status.directive';
import { BankAccount, MOCK_ACCOUNTS } from '../mock-data';

@Component({
  selector: 'app-bank-dashboard',
  standalone: true,
  imports: [AccountDetailsComponent, CurrencyFormatPipe, AccountStatusDirective],
  templateUrl: './bank-dashboard.html',
  styleUrl: './bank-dashboard.css',
})
export class BankDashboardComponent implements OnInit {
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
