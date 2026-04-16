import { Routes } from '@angular/router';
import { BankDashboardComponent } from './bank-dashboard/bank-dashboard';
import { ClientPortalComponent } from './client-portal/client-portal';
import { LoanOfficeComponent } from './loan-office/loan-office';
import { NotFoundComponent } from './not-found';

export const routes: Routes = [
  { path: '',             component: BankDashboardComponent },
  { path: 'client-portal', component: ClientPortalComponent  },
  { path: 'loan-office',   component: LoanOfficeComponent    },
  { path: '**',            component: NotFoundComponent      },
];
