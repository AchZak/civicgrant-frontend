import { FundingCallStatus } from './funding-calls-api';
import { fundingCallStateKeys } from './submission-period';

export const statusChoices = ['ALL', 'OPEN', 'UPCOMING', 'CLOSED'] as const;

export type StatusChoice = (typeof statusChoices)[number];

export function statusChoiceOf(value: string | undefined): StatusChoice {
  return statusChoices.find((choice) => choice === value) ?? 'ALL';
}

export function statusesOf(choice: StatusChoice): readonly FundingCallStatus[] {
  return choice === 'ALL' ? [] : [choice];
}

export function statusChoiceKey(choice: StatusChoice): string {
  return choice === 'ALL' ? 'fundingCalls.list.filter.allStatuses' : fundingCallStateKeys[choice];
}
