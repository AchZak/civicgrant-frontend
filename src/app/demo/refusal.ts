export class Refusal extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
  }
}

export function notFound(): Refusal {
  return new Refusal(404, 'resourceNotFound');
}

export function refuseIf(broken: boolean, code: string): void {
  if (broken) {
    throw new Refusal(400, code);
  }
}
