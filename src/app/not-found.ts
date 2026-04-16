import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-not-found',
    standalone: true,
    imports: [RouterLink],
    template: `
      <div class="not-found">
        <h2>404 — Page not found</h2>
        <p>The path you entered doesn't exist.</p>
        <a routerLink="/">Back to Dashboard</a>
      </div>
    `,
    styles: [`
        .not-found {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 80px 24px;
            text-align: center;
            gap: 12px;
        }

        h2 { font-size: 1.8rem; color: #1a1a2e; }
        p { color: #666; }
        a { color: #1565c0; font-weight: 600; }
    `]
})
export class NotFoundComponent {}
