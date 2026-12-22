import { HistoryStep } from './applications-api';

const labelKeys: Readonly<Record<HistoryStep, string>> = {
  CREATED: 'applications.historyStep.created',
  SUBMITTED: 'applications.historyStep.submitted',
  RECEIPT_EMAILED: 'applications.historyStep.receiptEmailed',
  INFORMATION_REQUESTED: 'applications.historyStep.informationRequested',
  INFORMATION_REQUEST_EMAILED: 'applications.historyStep.informationRequestEmailed',
  INFORMATION_PROVIDED: 'applications.historyStep.informationProvided',
  ASSESSED: 'applications.historyStep.assessed',
  APPROVED: 'applications.historyStep.approved',
  REJECTED: 'applications.historyStep.rejected',
  DECISION_EMAILED: 'applications.historyStep.decisionEmailed',
};

export function historyStepKey(step: HistoryStep): string {
  return Object.hasOwn(labelKeys, step) ? labelKeys[step] : 'applications.historyStep.unknown';
}
