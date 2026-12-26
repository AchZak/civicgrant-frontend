import { Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Clock } from '@primeicons/angular/clock';
import { CurrentLanguage } from '../../language/current-language';
import { brusselsDaysUntil } from '../brussels-day';
import { FundingCallSummary } from '../funding-calls-api';
import { lastMomentOf } from '../last-day-pipe';
import { fundingCallState } from '../submission-period';

// Further away, the date next to it says enough.
const daysWorthCounting = 30;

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
        return this.countdown('fundingCalls.timeLeft.opens', call.opensAt);
      case 'OPEN':
        return this.countdown('fundingCalls.timeLeft.closes', lastMomentOf(call.closesAt));
      default:
        return undefined;
    }
  });

  private countdown(key: string, instant: string): { key: string; when: string } | undefined {
    const days = brusselsDaysUntil(instant);
    if (days > daysWorthCounting) {
      return undefined;
    }
    const relativeTime = new Intl.RelativeTimeFormat(this.locale(), { numeric: 'auto' });
    return { key, when: relativeTime.format(days, 'day') };
  }
}
