import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { components } from '../api/schema';

export type FundingCall = components['schemas']['FundingCall'];
export type FundingCallSummary = components['schemas']['FundingCallSummary'];
export type FundingCallStatus = components['schemas']['FundingCallStatus'];
export type EligibilityCondition = components['schemas']['EligibilityCondition'];
export type CorrectFundingCallRequest = components['schemas']['CorrectFundingCallRequest'];
export type LaunchFundingCallRequest = components['schemas']['LaunchFundingCallRequest'];
type FundingCallPage = components['schemas']['FundingCallPage'];

export interface FundingCallsQuery {
  readonly page: number;
  readonly pageSize: number;
  readonly statuses: readonly FundingCallStatus[];
}

// The most the API gives in one page.
export const maxPageSize = 100;

const fundingCallsUrl = '/api/v1/fundingCalls';

export function fundingCallPageResource(query: () => FundingCallsQuery | undefined) {
  return httpResource<FundingCallPage>(() => {
    const wanted = query();
    if (wanted === undefined) {
      return undefined;
    }
    const { page, pageSize, statuses } = wanted;
    return { url: fundingCallsUrl, params: { status: statuses, page, pageSize } };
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

  launch(request: LaunchFundingCallRequest): Promise<FundingCall> {
    return firstValueFrom(this.http.post<FundingCall>(fundingCallsUrl, request));
  }

  correct(fundingCallId: string, request: CorrectFundingCallRequest): Promise<FundingCall> {
    return firstValueFrom(
      this.http.put<FundingCall>(`${fundingCallsUrl}/${fundingCallId}`, request),
    );
  }
}
