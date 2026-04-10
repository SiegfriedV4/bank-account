import { Component, Input, Output, EventEmitter, Attribute, OnInit } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { CurrencyFormatPipe } from '../pipes/currency-format.pipe';
import { BankAccount } from '../mock-data';

@Component({
  selector: 'app-account-details',
  standalone: true,
  imports: [CurrencyFormatPipe, TitleCasePipe],
  template: `
    <div class="details-card">
      <h2>{{ accountSectionTitle }}</h2>

      <p><strong>Owner:</strong> {{ account.accountHolder }}</p>
      <p><strong>Account Number:</strong> {{ account.accountNumber }}</p>
      <p><strong>Type:</strong> {{ account.type | titlecase }}</p>
      <p><strong>Status:</strong> {{ account.active ? 'Active' : 'Inactive' }}</p>

      <p>
        <strong>Balance:</strong>
        {{ account.balance | currencyFormat:account.currency }}
      </p>
    </div>
  `,
  styles: [`
    .details-card {
      padding: 20px;
      border-radius: 12px;
      background: #eef6ff;
      border: 1px solid #90caf9;
      max-width: 400px;
    }
  `]
})
export class AccountDetailsComponent implements OnInit {
  @Input() account!: BankAccount;
  @Output() balanceChanged = new EventEmitter<number>();

  constructor(
    @Attribute('accountTitle') public accountSectionTitle: string
  ) {}

  ngOnInit(): void {
    setInterval(() => {
      if (!this.account.active) return;
      const randomIncrease = Math.floor(Math.random() * 500);
      this.account.balance += randomIncrease;
      this.balanceChanged.emit(this.account.balance);
    }, 3000);
  }
}
