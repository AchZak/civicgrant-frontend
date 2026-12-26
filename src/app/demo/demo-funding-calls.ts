import { components } from '../api/schema';
import {
  CorrectFundingCallRequest,
  FundingCall,
  FundingCallsQuery,
  FundingCallStatus,
  LaunchFundingCallRequest,
} from '../funding-calls/funding-calls-api';
import { fundingCallStatus } from '../funding-calls/submission-period';
import { pageOf } from './demo-page';
import { DemoState } from './demo-state';
import { notFound, Refusal, refuseIf } from './refusal';

type FundingCallPage = components['schemas']['FundingCallPage'];

const listOrder: readonly FundingCallStatus[] = ['OPEN', 'UPCOMING', 'CLOSED'];

export class DemoFundingCalls {
  constructor(
    private readonly state: DemoState,
    private readonly now: Date,
  ) {}

  list({ page, pageSize, statuses }: FundingCallsQuery): FundingCallPage {
    const wanted = this.state.fundingCalls
      .filter((call) => statuses.length === 0 || statuses.includes(this.statusOf(call)))
      .sort((one, other) => this.inListOrder(one, other));
    return pageOf(wanted, page, pageSize, '/api/v1/fundingCalls');
  }

  get(id: string): FundingCall {
    const found = this.state.fundingCalls.find((call) => call.id === id);
    if (!found) {
      throw notFound();
    }
    return found;
  }

  launch({ reference, ...content }: LaunchFundingCallRequest): FundingCall {
    if (this.state.fundingCalls.some((call) => call.reference === reference)) {
      throw new Refusal(409, 'fundingCallReferenceTaken');
    }
    const call = { id: crypto.randomUUID(), reference, ...this.checked(content) };
    this.state.fundingCalls.push(call);
    return call;
  }

  correct(id: string, content: CorrectFundingCallRequest): FundingCall {
    const call = this.get(id);
    if (this.statusOf(call) !== 'UPCOMING') {
      throw new Refusal(409, 'fundingCallAlreadyOpen');
    }
    return Object.assign(call, this.checked(content));
  }

  private checked(content: CorrectFundingCallRequest): Omit<FundingCall, 'id' | 'reference'> {
    const { totalBudget, maxAmountPerApplication, closesAt } = content;
    refuseIf(totalBudget <= 0, 'totalBudgetNotPositive');
    refuseIf(maxAmountPerApplication <= 0, 'capPerApplicationNotPositive');
    refuseIf(maxAmountPerApplication > totalBudget, 'capPerApplicationExceedsBudget');
    refuseIf(Date.parse(closesAt) <= this.now.getTime(), 'fundingCallAlreadyClosed');
    return {
      ...content,
      conditions: content.conditions.map((text) => ({ id: crypto.randomUUID(), text })),
      committedBudget: 0,
      remainingBudget: totalBudget,
    };
  }

  private statusOf(call: FundingCall): FundingCallStatus {
    return fundingCallStatus(call, this.now.getTime());
  }

  // Like the API: open calls by deadline, upcoming ones by first day, closed ones latest first.
  private inListOrder(one: FundingCall, other: FundingCall): number {
    const status = this.statusOf(one);
    return (
      listOrder.indexOf(status) - listOrder.indexOf(this.statusOf(other)) ||
      sortDate(one, status) - sortDate(other, status) ||
      one.reference.localeCompare(other.reference)
    );
  }
}

function sortDate(call: FundingCall, status: FundingCallStatus): number {
  if (status === 'UPCOMING') {
    return Date.parse(call.opensAt);
  }
  return status === 'OPEN' ? Date.parse(call.closesAt) : -Date.parse(call.closesAt);
}
