import { InjectionToken } from '@angular/core';

export interface DashboardTheme {
  name: string;
  primaryColor: string;
  headerBackground: string;
}

export const DASHBOARD_THEME = new InjectionToken<DashboardTheme>('DASHBOARD_THEME');

export function themeFactory(): DashboardTheme {
  const hour = new Date().getHours();

  if (hour < 12) {
    return { name: 'Morning', primaryColor: '#f57f17', headerBackground: '#fff8e1' };
  } else if (hour < 18) {
    return { name: 'Afternoon', primaryColor: '#1565c0', headerBackground: '#e3f2fd' };
  } else {
    return { name: 'Evening', primaryColor: '#4a148c', headerBackground: '#f3e5f5' };
  }
}
