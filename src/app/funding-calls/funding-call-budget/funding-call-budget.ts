import { Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Detail } from '../../shared/detail/detail';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallBudgetMeter } from '../funding-call-budget-meter/funding-call-budget-meter';
import { FundingCallSummary } from '../funding-calls-api';

@Component({
  imports: [TranslocoDirective, Detail, FundingCallBudgetMeter, MoneyPipe],
  selector: 'app-funding-call-budget',
  templateUrl: './funding-call-budget.html',
})
export class FundingCallBudget {
  readonly call = input.required<FundingCallSummary>();
}
