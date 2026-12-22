import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { components } from '../api/schema';

export type FundingCall = components['schemas']['FundingCall'];
export type FundingCallStatus = components['schemas']['FundingCallStatus'];
export type EligibilityCondition = components['schemas']['EligibilityCondition'];
export type CorrectFundingCallRequest = components['schemas']['CorrectFundingCallRequest'];
export type OpenFundingCallRequest = components['schemas']['OpenFundingCallRequest'];
type FundingCallCollection = components['schemas']['FundingCallCollection'];

const fundingCallsUrl = '/api/v1/fundingCalls';

export function fundingCallsResource(status: () => FundingCallStatus | undefined) {
  return httpResource<FundingCallCollection>(() => {
    const wanted = status();
    return wanted === undefined ? undefined : { url: fundingCallsUrl, params: { status: wanted } };
  });
}

export function fundingCallResource(fundingCallId: () => string | undefined) {
  return httpResource<FundingCall>(() => {
    const id = fundingCallId();
    return id === undefined ? undefined : `${fundingCallsUrl}/${id}`;
  });
}

@Service()
export class FundingCallsApi {
  private readonly http = inject(HttpClient);

  open(request: OpenFundingCallRequest): Promise<FundingCall> {
    return firstValueFrom(this.http.post<FundingCall>(fundingCallsUrl, request));
  }

  correct(fundingCallId: string, request: CorrectFundingCallRequest): Promise<FundingCall> {
    return firstValueFrom(
      this.http.put<FundingCall>(`${fundingCallsUrl}/${fundingCallId}`, request),
    );
  }
}
