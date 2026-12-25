interface Page<T> {
  readonly items: T[];
  readonly page: number;
  readonly pageSize: number;
  readonly total: number;
  readonly self: string;
}

export function pageOf<T>(
  all: readonly T[],
  page: number,
  pageSize: number,
  self: string,
): Page<T> {
  const first = (page - 1) * pageSize;
  return { items: all.slice(first, first + pageSize), page, pageSize, total: all.length, self };
}
