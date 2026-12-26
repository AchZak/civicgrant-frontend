import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Skeleton } from 'primeng/skeleton';
import { CurrentLanguage } from '../../language/current-language';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallTimeLeft } from '../funding-call-time-left/funding-call-time-left';
import { fundingCallPageResource, maxPageSize } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';
import { acceptsApplications } from '../submission-period';

// The first step of a new application: only the calls someone can apply to.
@Component({
  imports: [
    RouterLink,
    TranslocoDirective,
    ChevronRight,
    Skeleton,
    BrusselsDatePipe,
    Detail,
    EmptyState,
    FundingCallTimeLeft,
    LastDayPipe,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
  ],
  selector: 'app-funding-call-picker',
  templateUrl: './funding-call-picker.html',
})
export class FundingCallPicker {
  protected readonly calls = fundingCallPageResource(() => ({
    page: 1,
    pageSize: maxPageSize,
    statuses: ['OPEN'],
  }));
  protected readonly choices = computed(() =>
    this.calls.hasValue()
      ? this.calls.value().items.filter((call) => acceptsApplications(call))
      : [],
  );
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
}
