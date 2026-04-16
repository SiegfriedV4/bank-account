import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { StarWarsService, SWCharacter, SWVehicle, SWStarship } from '../services/star-war.service';
import { LoanService } from '../services/loan.service';
import { CurrencyFormatPipe } from '../pipes/currency-format.pipe';

@Component({
  selector: 'app-client-portal',
  standalone: true,
  imports: [CurrencyFormatPipe],
  template: `
    <div class="portal">
      <h1>Client Portal</h1>

      <!-- Character profile -->
      @if (character()) {
        <div class="profile-card">
          <div class="avatar">{{ character()!.name[0] }}</div>
          <div class="profile-info">
            <h2>{{ character()!.name }}</h2>
            <p>Height: {{ character()!.height }} cm</p>
            <p>Films: {{ character()!.films.length }}</p>
          </div>
        </div>
      } @else {
        <div class="loading">Loading character profile...</div>
      }

      <!-- Loan request form -->
      <div class="loan-form">
        <h2>Request a Loan</h2>

        <div class="form-group">
          <label>Asset Type</label>
          <select (change)="onAssetTypeChange($event)">
            <option value="vehicle">Vehicle</option>
            <option value="starship">Starship</option>
          </select>
        </div>

        <div class="form-group">
          <label>Select Asset</label>
          <select (change)="onAssetSelect($event)">
            <option value="">-- Choose an asset --</option>
            @for (asset of currentAssets(); track asset.name) {
              <option [value]="asset.name">{{ asset.name }} — {{ asset.model }}</option>
            }
          </select>
        </div>

        <div class="form-group">
          <label>Loan Amount (ZAR)</label>
          <input
            type="number"
            min="0"
            placeholder="Enter amount"
            (input)="onAmountInput($event)" />
        </div>

        <button
          class="submit-btn"
          (click)="submitLoan()"
          [disabled]="!selectedAssetName() || loanAmountInput() <= 0">
          Submit Application
        </button>
      </div>

      <!-- My applications -->
      <div class="my-applications">
        <h2>My Applications</h2>

        @let myApps = loanService.forCharacter(characterId);

        @if (myApps.length === 0) {
          <p class="empty">No applications yet.</p>
        } @else {
          <table>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              @for (app of myApps; track app.id) {
                <tr>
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
                </tr>
              }
            </tbody>
          </table>
        }
      </div>
    </div>
  `,
  styles: [`
    .portal { padding: 24px; max-width: 800px; margin: 0 auto; font-family: sans-serif; }
    h1 { margin-bottom: 24px; color: #1a1a2e; }
    h2 { font-size: 1.2rem; margin-bottom: 16px; color: #333; }

    .profile-card {
      display: flex;
      align-items: center;
      gap: 16px;
      background: #e3f2fd;
      border: 1px solid #90caf9;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 32px;
    }

    .avatar {
      width: 52px; height: 52px;
      background: #1565c0;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    .profile-info p { margin: 2px 0; color: #555; font-size: 0.9rem; }

    .loading { padding: 24px; color: #888; font-style: italic; }

    .loan-form {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 32px;
    }

    .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
    .form-group label { font-size: 0.85rem; font-weight: 600; color: #444; }

    select, input {
      padding: 8px 12px;
      border: 1px solid #ccc;
      border-radius: 8px;
      font-size: 0.95rem;
    }

    .submit-btn {
      background: #1565c0;
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }

    .submit-btn:disabled { background: #90caf9; cursor: not-allowed; }

    .my-applications { background: #fff; border: 1px solid #e0e0e0; border-radius: 12px; padding: 24px; }

    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    th { background: #f0f4ff; padding: 10px 12px; text-align: left; font-weight: 600; }
    td { padding: 10px 12px; border-bottom: 1px solid #f0f0f0; }

    .badge { padding: 2px 10px; border-radius: 20px; font-size: 0.78rem; font-weight: 700; }
    .pending  { background: #fff3e0; color: #e65100; }
    .approved { background: #e8f5e9; color: #2e7d32; }
    .rejected { background: #ffebee; color: #c62828; }

    .empty { color: #aaa; font-style: italic; }
  `]
})
export class ClientPortalComponent implements OnInit {
  protected loanService = inject(LoanService);
  private swService = inject(StarWarsService);

  readonly characterId = 1; // Luke Skywalker

  character  = signal<SWCharacter | null>(null);
  vehicles   = signal<SWVehicle[]>([]);
  starships  = signal<SWStarship[]>([]);

  selectedAssetType = signal<'vehicle' | 'starship'>('vehicle');
  selectedAssetName = signal('');
  loanAmountInput   = signal(0);

  currentAssets = computed((): (SWVehicle | SWStarship)[] =>
    this.selectedAssetType() === 'vehicle' ? this.vehicles() : this.starships()
  );

  ngOnInit(): void {
    this.swService.getCharacter(this.characterId)
      .subscribe(c => this.character.set(c));

    this.swService.getVehicles()
      .subscribe(v => this.vehicles.set(v));

    this.swService.getStarships()
      .subscribe(s => this.starships.set(s));
  }

  onAssetTypeChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as 'vehicle' | 'starship';
    this.selectedAssetType.set(value);
    this.selectedAssetName.set('');
  }

  onAssetSelect(event: Event): void {
    this.selectedAssetName.set((event.target as HTMLSelectElement).value);
  }

  onAmountInput(event: Event): void {
    const value = parseFloat((event.target as HTMLInputElement).value);
    this.loanAmountInput.set(isNaN(value) ? 0 : value);
  }

  submitLoan(): void {
    const character = this.character();
    if (!character || !this.selectedAssetName() || this.loanAmountInput() <= 0) return;

    this.loanService.submit({
      characterId:   this.characterId,
      characterName: character.name,
      assetType:     this.selectedAssetType(),
      assetName:     this.selectedAssetName(),
      loanAmount:    this.loanAmountInput(),
    });

    this.selectedAssetName.set('');
    this.loanAmountInput.set(0);
  }
}