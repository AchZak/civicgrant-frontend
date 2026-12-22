import { FundingCall, FundingCallStatus } from './funding-calls-api';

// A hint for the UI only: the backend refuses a submission outside the period anyway.
export function acceptsApplications(call: FundingCall, now = Date.now()): boolean {
  return fundingCallStatus(call, now) === 'OPEN';
}

export function fundingCallStatus(call: FundingCall, now = Date.now()): FundingCallStatus {
  if (now < Date.parse(call.opensAt)) {
    return 'UPCOMING';
  }
  return now < Date.parse(call.closesAt) ? 'OPEN' : 'CLOSED';
}
