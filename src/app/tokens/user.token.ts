import { InjectionToken } from '@angular/core';

export interface LoggedInUser {
  name: string;
  email: string;
  role: string;
}

export const LOGGED_IN_USER = new InjectionToken<LoggedInUser>('LOGGED_IN_USER');
