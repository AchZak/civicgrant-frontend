import { inject, Pipe, PipeTransform } from '@angular/core';
import { CurrentLanguage } from '../language/current-language';

const formats = new Map<string, Intl.NumberFormat>();

function euros(locale: string, whole: boolean): Intl.NumberFormat {
  const key = `${locale} ${whole}`;
  let format = formats.get(key);
  if (format === undefined) {
    format = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: whole ? 0 : 2,
    });
    formats.set(key, format);
  }
  return format;
}

// Impure so it follows a language switch; the formats are cached, so it stays cheap.
@Pipe({
  name: 'money',
  pure: false,
})
export class MoneyPipe implements PipeTransform {
  private readonly locale = inject(CurrentLanguage).locale;

  transform(amount: number): string {
    return euros(this.locale(), Number.isInteger(amount)).format(amount);
  }
}
