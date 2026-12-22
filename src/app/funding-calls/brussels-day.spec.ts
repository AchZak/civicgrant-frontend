import {
  brusselsDayIn,
  brusselsDayOf,
  brusselsDaysUntil,
  endOfBrusselsDay,
  startOfBrusselsDay,
} from './brussels-day';

describe('brusselsDayOf', () => {
  it.each([
    ['midnight in winter', '2026-12-01T23:00:00Z', new Date(2026, 11, 2)],
    ['midnight in summer', '2026-07-14T22:00:00Z', new Date(2026, 6, 15)],
    ['the last moment of a summer day', '2026-07-15T21:59:59.999Z', new Date(2026, 6, 15)],
  ])('gives the calendar day in Brussels at %s', (_, instant, expected) => {
    // when
    const day = brusselsDayOf(instant);

    // then
    expect(day).toEqual(expected);
  });
});

describe('brusselsDayIn', () => {
  it.each([
    ['just before midnight', '2026-12-22T22:59:59Z', new Date(2027, 0, 5)],
    ['just after midnight', '2026-12-22T23:00:00Z', new Date(2027, 0, 6)],
    ['across the start of summer time', '2026-03-20T12:00:00Z', new Date(2026, 3, 3)],
  ])('counts fourteen days from today in Brussels %s', (_, now, expected) => {
    // when
    const day = brusselsDayIn(14, Date.parse(now));

    // then
    expect(day).toEqual(expected);
  });
});

describe('brusselsDaysUntil', () => {
  it.each([
    ['later the same day', '2026-12-22T22:59:59.999Z', '2026-12-22T08:00:00Z', 0],
    ['just after midnight', '2026-12-22T23:00:00Z', '2026-12-22T22:30:00Z', 1],
    ['across the start of summer time', '2026-03-29T22:00:00Z', '2026-03-28T12:00:00Z', 2],
    ['across the end of summer time', '2026-10-25T22:59:59Z', '2026-10-24T12:00:00Z', 1],
    ['into the next year', '2027-01-31T22:59:59Z', '2026-12-22T12:00:00Z', 40],
  ])('counts calendar days %s', (_, instant, now, expected) => {
    // when
    const days = brusselsDaysUntil(instant, Date.parse(now));

    // then
    expect(days).toBe(expected);
  });
});

describe('startOfBrusselsDay', () => {
  it.each([
    ['a winter day', new Date(2026, 11, 2), '2026-12-01T23:00:00.000Z'],
    ['a summer day', new Date(2026, 6, 15), '2026-07-14T22:00:00.000Z'],
    ['the day summer time starts', new Date(2026, 2, 29), '2026-03-28T23:00:00.000Z'],
    ['the day summer time ends', new Date(2026, 9, 25), '2026-10-24T22:00:00.000Z'],
  ])('gives midnight in Brussels on %s', (_, day, expected) => {
    // when
    const instant = startOfBrusselsDay(day);

    // then
    expect(instant).toBe(expected);
  });
});

describe('endOfBrusselsDay', () => {
  it.each([
    ['a winter day', new Date(2026, 11, 2), '2026-12-02T23:00:00.000Z'],
    ['a summer day', new Date(2026, 6, 15), '2026-07-15T22:00:00.000Z'],
    ['the day before summer time starts', new Date(2026, 2, 28), '2026-03-28T23:00:00.000Z'],
    ['the day summer time starts', new Date(2026, 2, 29), '2026-03-29T22:00:00.000Z'],
    ['the day summer time ends', new Date(2026, 9, 25), '2026-10-25T23:00:00.000Z'],
    ['the last day of the year', new Date(2026, 11, 31), '2026-12-31T23:00:00.000Z'],
  ])('gives the next midnight in Brussels on %s', (_, day, expected) => {
    // when
    const instant = endOfBrusselsDay(day);

    // then
    expect(instant).toBe(expected);
  });
});
