import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { MeterGroup, MeterItem } from 'primeng/metergroup';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallSummary } from '../funding-calls-api';
import { FundingCallState, fundingCallState } from '../submission-period';

const colors: Readonly<Record<FundingCallState, string>> = {
  UPCOMING: 'var(--p-primary-color)',
  OPEN: 'var(--p-primary-color)',
  BUDGET_USED_UP: 'var(--p-orange-600)',
  CLOSED: 'var(--p-surface-400)',
};

@Component({
  imports: [TranslocoDirective, MeterGroup, MoneyPipe],
  selector: 'app-funding-call-budget-meter',
  templateUrl: './funding-call-budget-meter.html',
})
export class FundingCallBudgetMeter {
  readonly call = input.required<FundingCallSummary>();

  protected readonly meter = computed<MeterItem[]>(() => [
    {
      value: (this.call().committedBudget / this.call().totalBudget) * 100,
      color: colors[fundingCallState(this.call())],
    },
  ]);
}
