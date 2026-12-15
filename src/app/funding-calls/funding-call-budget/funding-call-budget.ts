import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { MeterGroup, MeterItem } from 'primeng/metergroup';
import { Detail } from '../../shared/detail/detail';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCall } from '../funding-calls-api';

@Component({
  imports: [TranslocoDirective, MeterGroup, Detail, MoneyPipe],
  selector: 'app-funding-call-budget',
  templateUrl: './funding-call-budget.html',
})
export class FundingCallBudget {
  readonly call = input.required<FundingCall>();

  protected readonly meter = computed<MeterItem[]>(() => [
    {
      value: (this.call().committedBudget / this.call().totalBudget) * 100,
      color: 'var(--p-primary-color)',
    },
  ]);
}
