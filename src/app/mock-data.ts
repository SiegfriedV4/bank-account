export type Currency = 'ZAR' | 'USD' | 'EUR' | 'GBP';
export type AccountType = 'savings' | 'checking' | 'investment' | 'forex';

export interface BankAccount {
  id: number;
  title: string;
  accountHolder: string;
  balance: number;
  accountNumber: string;
  currency: Currency;
  active: boolean;
  type: AccountType;
}

export const MOCK_ACCOUNTS: BankAccount[] = [
  {
    id: 1,
    title: 'Primary Savings',
    accountHolder: 'Jamie Jones',
    balance: 42850.75,
    accountNumber: 'ZA1234567890',
    currency: 'ZAR',
    active: true,
    type: 'savings',
  },
  {
    id: 2,
    title: 'Cheque Account',
    accountHolder: 'Jamie Jones',
    balance: 8320.50,
    accountNumber: 'ZA0987654321',
    currency: 'ZAR',
    active: true,
    type: 'checking',
  },
  {
    id: 3,
    title: 'Investment Portfolio',
    accountHolder: 'Jamie Jones',
    balance: 95000.00,
    accountNumber: 'ZA1122334455',
    currency: 'ZAR',
    active: true,
    type: 'investment',
  },
  {
    id: 4,
    title: 'USD Forex Account',
    accountHolder: 'Jamie Jones',
    balance: 5200.00,
    accountNumber: 'US9988776655',
    currency: 'USD',
    active: true,
    type: 'forex',
  },
  {
    id: 5,
    title: 'EUR Forex Account',
    accountHolder: 'Jamie Jones',
    balance: 3100.00,
    accountNumber: 'EU5544332211',
    currency: 'EUR',
    active: true,
    type: 'forex',
  },
  {
    id: 6,
    title: 'Old Savings Account',
    accountHolder: 'Jamie Jones',
    balance: 0.00,
    accountNumber: 'ZA6677889900',
    currency: 'ZAR',
    active: false,
    type: 'savings',
  },
  {
    id: 7,
    title: 'Closed Cheque Account',
    accountHolder: 'Jamie Jones',
    balance: 0.00,
    accountNumber: 'ZA5566778899',
    currency: 'ZAR',
    active: false,
    type: 'checking',
  },
];
