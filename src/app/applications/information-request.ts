import {
  FieldTree,
  maxDate,
  maxLength,
  minDate,
  ReadonlyFieldTree,
  required,
  schema,
} from '@angular/forms/signals';
import { codeKey } from '../api/problem-messages';
import { brusselsDayIn, endOfBrusselsDay } from '../funding-calls/brussels-day';
import { onceTouched } from '../shared/server-errors';
import {
  Application,
  InformationReplyRequest,
  RequestInformationRequest,
  SupportingDocument,
} from './applications-api';

export interface QuestionModel {
  question: string;
  lastDay: Date | null;
}

const usualDaysToReply = 14;

export function firstDayToReplyBy(): Date {
  return brusselsDayIn(7);
}

export function lastDayToReplyBy(): Date {
  return brusselsDayIn(30);
}

export function emptyQuestion(): QuestionModel {
  return { question: '', lastDay: brusselsDayIn(usualDaysToReply) };
}

export function requestInformationRequestOf({
  question,
  lastDay,
}: QuestionModel): RequestInformationRequest | undefined {
  return lastDay === null ? undefined : { question, replyBy: endOfBrusselsDay(lastDay) };
}

export const questionSchema = schema<QuestionModel>((path) => {
  required(path.question, { when: onceTouched, message: codeKey('questionRequired') });
  maxLength(path.question, 4000, { message: codeKey('questionTooLong') });
  required(path.lastDay, {
    when: onceTouched,
    message: 'applications.informationRequest.validation.lastDayRequired',
  });
  minDate(path.lastDay, firstDayToReplyBy, { message: codeKey('replyDateTooSoon') });
  maxDate(path.lastDay, lastDayToReplyBy, { message: codeKey('replyDateTooLate') });
});

export function questionFields(
  fields: FieldTree<QuestionModel>,
): Readonly<Record<string, ReadonlyFieldTree<unknown>>> {
  return { question: fields.question, replyBy: fields.lastDay };
}

export const questionFieldOfCode: Readonly<Record<string, string>> = {
  questionRequired: 'question',
  questionTooLong: 'question',
  replyDateTooSoon: 'replyBy',
  replyDateTooLate: 'replyBy',
};

export const answerSchema = schema<InformationReplyRequest>((path) => {
  required(path.answer, { when: onceTouched, message: codeKey('answerRequired') });
  maxLength(path.answer, 4000, { message: codeKey('answerTooLong') });
});

export const answerFieldOfCode: Readonly<Record<string, string>> = {
  answerRequired: 'answer',
  answerTooLong: 'answer',
};

// What was submitted stays as it is; only what the applicant added since belongs to the reply.
export function documentsOfReply(application: Application): SupportingDocument[] {
  return application.documents.filter((document) => !wasSubmitted(document, application));
}

export function submittedDocuments(application: Application): SupportingDocument[] {
  return application.documents.filter((document) => wasSubmitted(document, application));
}

function wasSubmitted(document: SupportingDocument, { submittedAt }: Application): boolean {
  return submittedAt !== undefined && Date.parse(document.uploadedAt) <= Date.parse(submittedAt);
}

// Hints for the UI only: the backend compares the same date with its own clock.
export function isReplyAwaited(application: Application, now = Date.now()): boolean {
  const { status, informationRequest } = application;
  return (
    status === 'INFORMATION_REQUESTED' &&
    informationRequest !== undefined &&
    now < Date.parse(informationRequest.replyBy)
  );
}

export function isReadyToAssess(application: Application, now = Date.now()): boolean {
  return (
    application.status === 'SUBMITTED' ||
    (application.status === 'INFORMATION_REQUESTED' && !isReplyAwaited(application, now))
  );
}
