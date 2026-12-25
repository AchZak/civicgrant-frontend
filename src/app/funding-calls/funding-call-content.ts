import {
  apply,
  applyEach,
  FieldTree,
  maxLength,
  minDate,
  pattern,
  ReadonlyFieldTree,
  required,
  schema,
} from '@angular/forms/signals';
import { codeKey } from '../api/problem-messages';
import { onceTouched } from '../shared/server-errors';
import { brusselsDayIn, brusselsDayOf, endOfBrusselsDay, startOfBrusselsDay } from './brussels-day';
import {
  CorrectFundingCallRequest,
  FundingCall,
  LaunchFundingCallRequest,
} from './funding-calls-api';
import { lastMomentOf } from './last-day-pipe';

type LocalizedText = FundingCall['title'];

export interface FundingCallContentModel {
  title: LocalizedText;
  purpose: LocalizedText;
  conditions: LocalizedText[];
  firstDay: Date | null;
  lastDay: Date | null;
  totalBudget: number | null;
  maxAmountPerApplication: number | null;
}

export interface FundingCallOpeningModel {
  reference: string;
  content: FundingCallContentModel;
}

export const maxConditions = 10;

export function emptyText(): LocalizedText {
  return { nl: '', fr: '' };
}

export function emptyFundingCallContent(): FundingCallContentModel {
  return {
    title: emptyText(),
    purpose: emptyText(),
    conditions: [emptyText()],
    firstDay: null,
    lastDay: null,
    totalBudget: null,
    maxAmountPerApplication: null,
  };
}

export function earliestFirstDay(): Date {
  return brusselsDayIn(0);
}

export function earliestLastDay(firstDay: Date | null): Date {
  const day = firstDay ?? earliestFirstDay();
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
}

export function fundingCallContentOf(call: FundingCall): FundingCallContentModel {
  return {
    title: call.title,
    purpose: call.purpose,
    conditions: call.conditions.map((condition) => condition.text),
    firstDay: brusselsDayOf(call.opensAt),
    lastDay: brusselsDayOf(lastMomentOf(call.closesAt)),
    totalBudget: call.totalBudget,
    maxAmountPerApplication: call.maxAmountPerApplication,
  };
}

export function launchFundingCallRequestOf(
  model: FundingCallOpeningModel,
): LaunchFundingCallRequest | undefined {
  const content = correctFundingCallRequestOf(model.content);
  return content && { reference: model.reference, ...content };
}

// The call accepts applications from the start of the first day to the end of the last, in Brussels.
// The schema's required rules make sure the nulls are gone before this runs.
export function correctFundingCallRequestOf(
  model: FundingCallContentModel,
): CorrectFundingCallRequest | undefined {
  const { title, purpose, conditions } = model;
  const { firstDay, lastDay, totalBudget, maxAmountPerApplication } = model;
  if (
    firstDay === null ||
    lastDay === null ||
    totalBudget === null ||
    maxAmountPerApplication === null
  ) {
    return undefined;
  }
  return {
    title,
    purpose,
    conditions,
    opensAt: startOfBrusselsDay(firstDay),
    closesAt: endOfBrusselsDay(lastDay),
    totalBudget,
    maxAmountPerApplication,
  };
}

export const fundingCallReferenceSchema = schema<string>((reference) => {
  required(reference, {
    when: onceTouched,
    message: 'fundingCalls.validation.referenceRequired',
  });
  maxLength(reference, 30, { message: codeKey('fundingCallReferenceInvalid') });
  pattern(reference, /^[A-Z0-9-]+$/, { message: codeKey('fundingCallReferenceInvalid') });
});

function localizedTextSchema(requiredKey: string, limit: number, tooLongCode: string) {
  return schema<LocalizedText>((text) => {
    for (const language of [text.nl, text.fr]) {
      required(language, { when: onceTouched, message: requiredKey });
      maxLength(language, limit, { message: codeKey(tooLongCode) });
    }
  });
}

export const fundingCallContentSchema = schema<FundingCallContentModel>((path) => {
  apply(
    path.title,
    localizedTextSchema('fundingCalls.validation.titleRequired', 200, 'fundingCallTitleTooLong'),
  );
  apply(
    path.purpose,
    localizedTextSchema(
      'fundingCalls.validation.purposeRequired',
      2000,
      'fundingCallPurposeTooLong',
    ),
  );
  applyEach(
    path.conditions,
    localizedTextSchema(
      'fundingCalls.validation.conditionRequired',
      500,
      'eligibilityConditionTooLong',
    ),
  );
  required(path.firstDay, {
    when: onceTouched,
    message: 'fundingCalls.validation.firstDayRequired',
  });
  required(path.lastDay, { when: onceTouched, message: 'fundingCalls.validation.lastDayRequired' });
  minDate(path.lastDay, ({ valueOf }) => earliestLastDay(valueOf(path.firstDay)), {
    message: 'fundingCalls.validation.lastDayNotAfterFirstDay',
  });
  required(path.totalBudget, {
    when: onceTouched,
    message: 'fundingCalls.validation.totalBudgetRequired',
  });
  required(path.maxAmountPerApplication, {
    when: onceTouched,
    message: 'fundingCalls.validation.maxAmountPerApplicationRequired',
  });
});

export function fundingCallContentFields(
  fields: FieldTree<FundingCallContentModel>,
): Readonly<Record<string, ReadonlyFieldTree<unknown>>> {
  return {
    'title.nl': fields.title.nl,
    'title.fr': fields.title.fr,
    'purpose.nl': fields.purpose.nl,
    'purpose.fr': fields.purpose.fr,
    opensAt: fields.firstDay,
    closesAt: fields.lastDay,
    totalBudget: fields.totalBudget,
    maxAmountPerApplication: fields.maxAmountPerApplication,
  };
}

// The codes about a text don't say which language or condition, so they stay on the form.
export const fundingCallFieldOfCode: Readonly<Record<string, string>> = {
  fundingCallReferenceInvalid: 'reference',
  fundingCallReferenceTaken: 'reference',
  submissionPeriodClosesBeforeOpening: 'closesAt',
  fundingCallAlreadyClosed: 'closesAt',
  totalBudgetNotPositive: 'totalBudget',
  capPerApplicationNotPositive: 'maxAmountPerApplication',
  capPerApplicationExceedsBudget: 'maxAmountPerApplication',
};
