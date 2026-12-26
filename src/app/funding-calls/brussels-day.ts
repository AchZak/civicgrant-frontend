const brusselsOffset = new Intl.DateTimeFormat('en', {
  timeZone: 'Europe/Brussels',
  timeZoneName: 'longOffset',
});

// A date picker's Date is midnight in the browser's time zone: only its calendar day counts.
export function startOfBrusselsDay(day: Date): string {
  return brusselsMidnight(day.getFullYear(), day.getMonth(), day.getDate()).toISOString();
}

export function endOfBrusselsDay(day: Date): string {
  return brusselsMidnight(day.getFullYear(), day.getMonth(), day.getDate() + 1).toISOString();
}

// The day as a date picker wants it: midnight in the browser's time zone.
export function brusselsDayOf(instant: string): Date {
  const utc = Date.parse(instant);
  const day = new Date(utc + offsetInMinutes(utc) * 60_000);
  return new Date(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate());
}

// Today in Brussels plus a number of days, as a date picker wants it.
export function brusselsDayIn(days: number, now = Date.now()): Date {
  const today = brusselsDayOf(new Date(now).toISOString());
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
}

// Counts calendar days in Brussels, not periods of 24 hours: a call closing tonight closes today.
export function brusselsDaysUntil(instant: string, now = Date.now()): number {
  return brusselsDayNumber(Date.parse(instant)) - brusselsDayNumber(now);
}

function brusselsDayNumber(instant: number): number {
  return Math.floor((instant + offsetInMinutes(instant) * 60_000) / 86_400_000);
}

function brusselsMidnight(year: number, monthIndex: number, day: number): Date {
  const utcMidnight = Date.UTC(year, monthIndex, day);
  // The offset at UTC midnight can differ from the one at Brussels midnight, so look again.
  const firstGuess = utcMidnight - offsetInMinutes(utcMidnight) * 60_000;
  return new Date(utcMidnight - offsetInMinutes(firstGuess) * 60_000);
}

function offsetInMinutes(instant: number): number {
  const name = brusselsOffset.formatToParts(instant).find((part) => part.type === 'timeZoneName');
  const match = /GMT([+-])(\d{2}):(\d{2})/.exec(name?.value ?? '');
  if (match === null) {
    return 0;
  }
  const [, sign, hours, minutes] = match;
  const offset = Number(hours) * 60 + Number(minutes);
  return sign === '-' ? -offset : offset;
}
