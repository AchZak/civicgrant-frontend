import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Card } from 'primeng/card';
import { Skeleton } from 'primeng/skeleton';
import { CurrentLanguage } from '../../language/current-language';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallBudget } from '../funding-call-budget/funding-call-budget';
import { emptyKeys } from '../funding-call-table/funding-call-table';
import { fundingCallsResource, FundingCallStatus } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';

@Component({
  imports: [
    RouterLink,
    TranslocoDirective,
    Card,
    Skeleton,
    BrusselsDatePipe,
    Detail,
    FundingCallBudget,
    LastDayPipe,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
  ],
  selector: 'app-funding-call-cards',
  templateUrl: './funding-call-cards.html',
})
export class FundingCallCards {
  readonly status = input.required<FundingCallStatus>();

  protected readonly calls = fundingCallsResource(this.status);
  protected readonly upcoming = computed(() => this.status() === 'UPCOMING');
  protected readonly emptyKey = computed(() => emptyKeys[this.status()]);
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
}
