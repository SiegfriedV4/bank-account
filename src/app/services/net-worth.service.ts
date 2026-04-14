import { Injectable } from '@angular/core';
import { BankAccount } from '../mock-data';

export abstract class NetWorthCalculator {
  abstract calculate(accounts: BankAccount[]): number;
}

@Injectable()
export class NetWorthService extends NetWorthCalculator {
  calculate(accounts: BankAccount[]): number {
    return accounts
      .filter(a => a.active)
      .reduce((total, a) => total + a.balance, 0);
  }
}
