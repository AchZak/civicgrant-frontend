export const pageSizes = [10, 20, 50] as const;

export const defaultPageSize = pageSizes[0];

export function pageOf(value: string | undefined): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function pageSizeOf(value: string | undefined): number {
  return pageSizes.find((size) => String(size) === value) ?? defaultPageSize;
}
