import { applicationStatusKey } from './application-status';
import { ApplicationStatus } from './applications-api';

// What staff can filter on. They never see drafts, so those aren't a choice.
export const statusChoices = [
  'ALL',
  'TO_ASSESS',
  'SUBMITTED',
  'INFORMATION_REQUESTED',
  'ASSESSED',
  'APPROVED',
  'REJECTED',
] as const;

export type StatusChoice = (typeof statusChoices)[number];

const waiting: readonly StatusChoice[] = [
  'TO_ASSESS',
  'SUBMITTED',
  'INFORMATION_REQUESTED',
  'ASSESSED',
];

export function statusChoiceOf(value: string | undefined): StatusChoice | undefined {
  return statusChoices.find((choice) => choice === value);
}

export function statusesOf(choice: StatusChoice): readonly ApplicationStatus[] {
  switch (choice) {
    case 'ALL':
      return [];
    // Once the reply date has passed, one without an answer can be assessed too.
    case 'TO_ASSESS':
      return ['SUBMITTED', 'INFORMATION_REQUESTED'];
    default:
      return [choice];
  }
}

export function isWaiting(choice: StatusChoice): boolean {
  return waiting.includes(choice);
}

export function statusChoiceKey(choice: StatusChoice): string {
  switch (choice) {
    case 'ALL':
      return 'applications.list.filter.allStatuses';
    case 'TO_ASSESS':
      return 'applications.list.filter.toAssess';
    default:
      return applicationStatusKey(choice);
  }
}
