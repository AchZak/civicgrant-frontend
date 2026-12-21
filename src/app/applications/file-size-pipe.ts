import { inject, Pipe, PipeTransform } from '@angular/core';
import { CurrentLanguage } from '../language/current-language';

const kilobyte = 1024;
const megabyte = 1024 * kilobyte;

type SizeUnit = 'byte' | 'kilobyte' | 'megabyte';

const formats = new Map<string, Intl.NumberFormat>();

function sizeIn(unit: SizeUnit, locale: string): Intl.NumberFormat {
  const key = `${locale} ${unit}`;
  let format = formats.get(key);
  if (format === undefined) {
    format = new Intl.NumberFormat(locale, { style: 'unit', unit, maximumFractionDigits: 1 });
    formats.set(key, format);
  }
  return format;
}

function inLargestUnit(bytes: number): [number, SizeUnit] {
  if (bytes >= megabyte) {
    return [bytes / megabyte, 'megabyte'];
  }
  if (bytes >= kilobyte) {
    return [bytes / kilobyte, 'kilobyte'];
  }
  return [bytes, 'byte'];
}

@Pipe({
  name: 'fileSize',
  pure: false,
})
export class FileSizePipe implements PipeTransform {
  private readonly locale = inject(CurrentLanguage).locale;

  transform(bytes: number): string {
    const [value, unit] = inLargestUnit(bytes);
    return sizeIn(unit, this.locale()).format(value);
  }
}
