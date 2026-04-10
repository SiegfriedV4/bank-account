# Bank Account Dashboard

An Angular demo app that simulates a multi-account banking dashboard.

## Features

- View a list of bank accounts (savings, checking, investment, forex)
- Click an active account to see its details
- Balance auto-increments every 3 seconds for active accounts
- Inactive accounts are visually distinguished and non-selectable
- Currency formatting via a custom pipe (ZAR, USD, EUR, GBP)

## Highlights of what was used to create

| Concept | Usage |
|---|---|
| Standalone Components | `BankDashboardComponent`, `AccountDetailsComponent` |
| Signals | Loading state in the dashboard |
| Custom Pipe | `CurrencyFormatPipe` — formats balance by currency |
| Custom Directive | `AccountStatusDirective` — styles accounts by active status |
| `@Attribute` | Static `accountTitle` injected into `AccountDetailsComponent` |
| `@Input` / `@Output` | Account selection and balance change events |

## Getting Started

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200`.
