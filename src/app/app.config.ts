import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { LOGGED_IN_USER } from './tokens/user.token';
import { DASHBOARD_THEME, themeFactory } from './tokens/theme.token';
import { NetWorthCalculator, NetWorthService } from './services/net-worth.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    // useValue — provide a static object directly, no class needed
    {
      provide: LOGGED_IN_USER,
      useValue: {
        name: 'Jamie Jones',
        email: 'jamie.jones@fnb.co.za',
        role: 'Account Holder',
      },
    },

    // useClass — inject the abstract token, Angular resolves it to the concrete service
    {
      provide: NetWorthCalculator,
      useClass: NetWorthService,
    },

    // useFactory — run a function at creation time to decide which theme to return
    {
      provide: DASHBOARD_THEME,
      useFactory: themeFactory,
    },
  ],
};
