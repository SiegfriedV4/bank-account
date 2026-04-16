import { Injectable, signal } from '@angular/core';

export interface LoanApplication {
  id:            number;
  characterId:   number;
  characterName: string;
  assetType:     'vehicle' | 'starship';
  assetName:     string;
  loanAmount:    number;
  status:        'pending' | 'approved' | 'rejected';
  submittedAt:   Date;
}

const MOCK_LOAN_APPLICATIONS: LoanApplication[] = [
  {
    id: 1,
    characterId: 1,
    characterName: 'Luke Skywalker',
    assetType: 'starship',
    assetName: 'X-wing',
    loanAmount: 149999,
    status: 'approved',
    submittedAt: new Date('2025-01-10'),
  },
  {
    id: 2,
    characterId: 4,
    characterName: 'Darth Vader',
    assetType: 'starship',
    assetName: 'TIE Advanced x1',
    loanAmount: 215000,
    status: 'pending',
    submittedAt: new Date('2025-02-14'),
  },
  {
    id: 3,
    characterId: 14,
    characterName: 'Han Solo',
    assetType: 'starship',
    assetName: 'Millennium Falcon',
    loanAmount: 375000,
    status: 'rejected',
    submittedAt: new Date('2025-03-01'),
  },
  {
    id: 4,
    characterId: 1,
    characterName: 'Luke Skywalker',
    assetType: 'vehicle',
    assetName: 'Snowspeeder',
    loanAmount: 42000,
    status: 'pending',
    submittedAt: new Date('2025-03-20'),
  },
];

@Injectable({ providedIn: 'root' })
export class LoanService {
  applications = signal<LoanApplication[]>(MOCK_LOAN_APPLICATIONS);

  submit(application: Omit<LoanApplication, 'id' | 'status' | 'submittedAt'>): void {
    this.applications.update(list => [...list,
      { ...application,
        id: Date.now(),
        status: 'pending',
        submittedAt: new Date(),
      },
    ]);
  }

  approve(id: number): void {
    this.applications.update(list => list.map((app): LoanApplication =>
        app.id === id ? { ...app, status: 'approved' } : app
      )
    );
  }

  reject(id: number): void {
    this.applications.update(list => list.map((app): LoanApplication =>
        app.id === id ? { ...app, status: 'rejected' } : app
      )
    );
  }

  forCharacter(characterId: number): LoanApplication[] {
    return this.applications().filter(app => app.characterId === characterId);
  }
}
