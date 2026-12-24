import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { MeterGroup, MeterItem } from 'primeng/metergroup';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallSummary } from '../funding-calls-api';
import { fundingCallStatus } from '../submission-period';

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
      color:
        fundingCallStatus(this.call()) === 'CLOSED'
          ? 'var(--p-surface-400)'
          : 'var(--p-primary-color)',
    },
  ]);
}
