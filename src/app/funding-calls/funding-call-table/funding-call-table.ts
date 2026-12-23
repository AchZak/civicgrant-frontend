import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TableModule } from 'primeng/table';
import { CurrentLanguage } from '../../language/current-language';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallStatusTag } from '../funding-call-status-tag/funding-call-status-tag';
import { fundingCallsResource, FundingCallStatus } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';
import { fundingCallState } from '../submission-period';

export const emptyKeys: Readonly<Record<FundingCallStatus, string>> = {
  UPCOMING: 'fundingCalls.list.empty.upcoming',
  OPEN: 'fundingCalls.list.empty.open',
  CLOSED: 'fundingCalls.list.empty.closed',
};

@Component({
  imports: [
    RouterLink,
    TranslocoDirective,
    TableModule,
    BrusselsDatePipe,
    FundingCallStatusTag,
    LastDayPipe,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
  ],
  selector: 'app-funding-call-table',
  templateUrl: './funding-call-table.html',
})
export class FundingCallTable {
  readonly status = input.required<FundingCallStatus>();

  protected readonly calls = fundingCallsResource(this.status);
  protected readonly stateOf = fundingCallState;
  protected readonly items = computed(() => this.calls.value()?.items ?? []);
  protected readonly upcoming = computed(() => this.status() === 'UPCOMING');
  protected readonly emptyKey = computed(() => emptyKeys[this.status()]);
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
}
