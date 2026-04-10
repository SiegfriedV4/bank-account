import { Pipe, PipeTransform } from '@angular/core';

@Pipe({name: 'currencyFormat',standalone: true,})
export class CurrencyFormatPipe implements PipeTransform {
  private localeMap: Record<string, string> = {
    ZAR: 'en-ZA',
    USD: 'en-US',
    EUR: 'de-DE',
    GBP: 'en-GB',
  };

  transform(amount: number, currency: string = 'ZAR'): string {
    const locale = this.localeMap[currency] ?? 'en-US';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  }
}
