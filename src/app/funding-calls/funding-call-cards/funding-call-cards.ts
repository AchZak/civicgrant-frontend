import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Skeleton } from 'primeng/skeleton';
import { CurrentLanguage } from '../../language/current-language';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { Panel } from '../../shared/panel/panel';
import { FundingCallBudget } from '../funding-call-budget/funding-call-budget';
import { FundingCallStatusTag } from '../funding-call-status-tag/funding-call-status-tag';
import { FundingCallTimeLeft } from '../funding-call-time-left/funding-call-time-left';
import { fundingCallPageResource, maxPageSize } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';
import { acceptsApplications, fundingCallState } from '../submission-period';

@Component({
  imports: [
    RouterLink,
    TranslocoDirective,
    Skeleton,
    BrusselsDatePipe,
    Detail,
    EmptyState,
    FundingCallBudget,
    FundingCallStatusTag,
    FundingCallTimeLeft,
    LastDayPipe,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
    Panel,
  ],
  selector: 'app-funding-call-cards',
  templateUrl: './funding-call-cards.html',
})
export class FundingCallCards {
  protected readonly calls = fundingCallPageResource(() => ({
    page: 1,
    pageSize: maxPageSize,
    statuses: ['OPEN'],
  }));
  // The API sorts by last day; a call that takes no more applications goes last.
  protected readonly cards = computed(() => {
    const calls = this.calls.hasValue() ? this.calls.value().items : [];
    return [
      ...calls.filter((call) => acceptsApplications(call)),
      ...calls.filter((call) => !acceptsApplications(call)),
    ];
  });
  protected readonly stateOf = fundingCallState;
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
}
