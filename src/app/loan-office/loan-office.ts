import { Component, inject } from '@angular/core';
import { LoanService } from '../services/loan.service';
import { CurrencyFormatPipe } from '../pipes/currency-format.pipe';

@Component({
  selector: 'app-loan-office',
  standalone: true,
  imports: [CurrencyFormatPipe],
  template: `
    <div class="office">
      <h1>Loan Office</h1>

      <!-- @let: compute summary stats once per render -->
      @let allApps  = loanService.applications();
      @let pending  = allApps.filter(a => a.status === 'pending').length;
      @let approved = allApps.filter(a => a.status === 'approved').length;
      @let rejected = allApps.filter(a => a.status === 'rejected').length;

      <div class="stats">
        <div class="stat pending-stat">
          <span class="stat-value">{{ pending }}</span>
          <span class="stat-label">Pending</span>
        </div>
        <div class="stat approved-stat">
          <span class="stat-value">{{ approved }}</span>
          <span class="stat-label">Approved</span>
        </div>
        <div class="stat rejected-stat">
          <span class="stat-value">{{ rejected }}</span>
          <span class="stat-label">Rejected</span>
        </div>
      </div>

      <!-- Applications table -->
      @if (allApps.length === 0) {
        <p class="empty">No applications on record.</p>
      } @else {
        <table>
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Asset</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (app of allApps; track app.id) {
              <tr>
                <td>{{ app.characterName }}</td>
                <td>{{ app.assetName }}</td>
                <td>{{ app.assetType }}</td>
                <td>{{ app.loanAmount | currencyFormat:'ZAR' }}</td>
                <td>
                  @switch (app.status) {
                    @case ('pending')  { <span class="badge pending">Pending</span>  }
                    @case ('approved') { <span class="badge approved">Approved</span> }
                    @case ('rejected') { <span class="badge rejected">Rejected</span> }
                  }
                </td>
                <td>
                  @if (app.status === 'pending') {
                    <button class="btn-approve" (click)="loanService.approve(app.id)">Approve</button>
                    <button class="btn-reject"  (click)="loanService.reject(app.id)">Reject</button>
                  } @else {
                    <span class="no-action">—</span>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
  styles: [`
    .office { padding: 24px; max-width: 1000px; margin: 0 auto; font-family: sans-serif; }
    h1 { margin-bottom: 24px; color: #1a1a2e; }

    .stats {
      display: flex;
      gap: 16px;
      margin-bottom: 32px;
    }

    .stat {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      border-radius: 12px;
      border: 1px solid #e0e0e0;
    }

    .stat-value { font-size: 2rem; font-weight: 700; }
    .stat-label { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: #888; }

    .pending-stat  { background: #fff3e0; border-color: #ffcc80; }
    .approved-stat { background: #e8f5e9; border-color: #a5d6a7; }
    .rejected-stat { background: #ffebee; border-color: #ef9a9a; }

    .pending-stat  .stat-value { color: #e65100; }
    .approved-stat .stat-value { color: #2e7d32; }
    .rejected-stat .stat-value { color: #c62828; }

    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; background: #fff; border-radius: 12px; overflow: hidden; border: 1px solid #e0e0e0; }
    th { background: #f0f4ff; padding: 12px 14px; text-align: left; font-weight: 600; color: #1a1a2e; }
    td { padding: 12px 14px; border-bottom: 1px solid #f0f0f0; vertical-align: middle; }
    tr:last-child td { border-bottom: none; }

    .badge { padding: 2px 10px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; }
    .pending  { background: #fff3e0; color: #e65100; }
    .approved { background: #e8f5e9; color: #2e7d32; }
    .rejected { background: #ffebee; color: #c62828; }

    .btn-approve, .btn-reject {
      border: none;
      padding: 5px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      margin-right: 6px;
    }

    .btn-approve { background: #e8f5e9; color: #2e7d32; }
    .btn-reject  { background: #ffebee; color: #c62828; }
    .btn-approve:hover { background: #c8e6c9; }
    .btn-reject:hover  { background: #ffcdd2; }

    .no-action { color: #ccc; }
    .empty { color: #aaa; font-style: italic; padding: 24px 0; }
  `]
})
export class LoanOfficeComponent {
  protected loanService = inject(LoanService);
}
