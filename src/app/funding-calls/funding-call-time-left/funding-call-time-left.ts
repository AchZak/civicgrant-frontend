import { Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Clock } from '@primeicons/angular/clock';
import { CurrentLanguage } from '../../language/current-language';
import { brusselsDaysUntil } from '../brussels-day';
import { FundingCallSummary } from '../funding-calls-api';
import { lastMomentOf } from '../last-day-pipe';
import { fundingCallState } from '../submission-period';

@Component({
  imports: [TranslocoDirective, Clock],
  selector: 'app-funding-call-time-left',
  templateUrl: './funding-call-time-left.html',
})
export class FundingCallTimeLeft {
  readonly call = input.required<FundingCallSummary>();

  private readonly locale = inject(CurrentLanguage).locale;

  protected readonly timeLeft = computed(() => {
    const call = this.call();
    switch (fundingCallState(call)) {
      case 'UPCOMING':
        return { key: 'fundingCalls.timeLeft.opens', when: this.daysUntil(call.opensAt) };
      case 'OPEN':
        return {
          key: 'fundingCalls.timeLeft.closes',
          when: this.daysUntil(lastMomentOf(call.closesAt)),
        };
      default:
        return undefined;
    }
  });

  private daysUntil(instant: string): string {
    const relativeTime = new Intl.RelativeTimeFormat(this.locale(), { numeric: 'auto' });
    return relativeTime.format(brusselsDaysUntil(instant), 'day');
  }
}
