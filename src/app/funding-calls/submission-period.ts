import { FundingCall, FundingCallStatus } from './funding-calls-api';

export type FundingCallState = FundingCallStatus | 'BUDGET_USED_UP';

// A hint for the UI only: the backend refuses the application anyway.
export function acceptsApplications(call: FundingCall, now = Date.now()): boolean {
  return fundingCallState(call, now) === 'OPEN';
}

// The API's status only follows the dates, so an open call can have nothing left to grant.
export function fundingCallState(call: FundingCall, now = Date.now()): FundingCallState {
  const status = fundingCallStatus(call, now);
  return status === 'OPEN' && call.remainingBudget <= 0 ? 'BUDGET_USED_UP' : status;
}

export function fundingCallStatus(call: FundingCall, now = Date.now()): FundingCallStatus {
  if (now < Date.parse(call.opensAt)) {
    return 'UPCOMING';
  }
  return now < Date.parse(call.closesAt) ? 'OPEN' : 'CLOSED';
}
