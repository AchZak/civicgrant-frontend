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
  switch (choice) {
    case 'ALL':
      return 'fundingCalls.list.filter.allStatuses';
    // The API's OPEN only follows the dates, so it includes calls whose budget is used up.
    case 'OPEN':
      return 'fundingCalls.list.filter.ongoing';
    default:
      return fundingCallStateKeys[choice];
  }
}
