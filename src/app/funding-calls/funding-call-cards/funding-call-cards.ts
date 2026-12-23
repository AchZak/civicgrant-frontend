import { Component, computed, inject, input } from '@angular/core';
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
import { emptyKeys } from '../funding-call-table/funding-call-table';
import { FundingCallStatusTag } from '../funding-call-status-tag/funding-call-status-tag';
import { FundingCallTimeLeft } from '../funding-call-time-left/funding-call-time-left';
import { fundingCallsResource, FundingCallStatus } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';
import { fundingCallState } from '../submission-period';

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
  readonly status = input.required<FundingCallStatus>();

  protected readonly calls = fundingCallsResource(this.status);
  protected readonly stateOf = fundingCallState;
  protected readonly upcoming = computed(() => this.status() === 'UPCOMING');
  protected readonly emptyKey = computed(() => emptyKeys[this.status()]);
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
}
