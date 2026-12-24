import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Select } from 'primeng/select';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { CurrentLanguage } from '../../language/current-language';
import { translatedOptions } from '../../language/translated-options';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { FormRow } from '../../shared/form-row/form-row';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { FundingCallBudgetMeter } from '../funding-call-budget-meter/funding-call-budget-meter';
import { FundingCallStatusTag } from '../funding-call-status-tag/funding-call-status-tag';
import { FundingCallTimeLeft } from '../funding-call-time-left/funding-call-time-left';
import { fundingCallPageResource, FundingCallsQuery } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';
import {
  StatusChoice,
  statusChoiceKey,
  statusChoiceOf,
  statusChoices,
  statusesOf,
} from '../status-choice';
import { fundingCallState } from '../submission-period';

const pageSize = 20;

const emptyKeys: Readonly<Record<StatusChoice, string>> = {
  ALL: 'fundingCalls.list.empty.all',
  OPEN: 'fundingCalls.list.empty.open',
  UPCOMING: 'fundingCalls.list.empty.upcoming',
  CLOSED: 'fundingCalls.list.empty.closed',
};

@Component({
  imports: [
    NgTemplateOutlet,
    FormField,
    RouterLink,
    TranslocoDirective,
    Select,
    TableModule,
    BrusselsDatePipe,
    EmptyState,
    FormRow,
    FundingCallBudgetMeter,
    FundingCallStatusTag,
    FundingCallTimeLeft,
    LastDayPipe,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
  ],
  selector: 'app-funding-call-table',
  templateUrl: './funding-call-table.html',
})
export class FundingCallTable {
  readonly status = input<string>();

  private readonly router = inject(Router);

  protected readonly pageSize = pageSize;
  protected readonly stateOf = fundingCallState;
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;

  private readonly statusChoice = computed(() => statusChoiceOf(this.status()));
  private readonly query = linkedSignal<FundingCallsQuery>(() => ({
    page: 1,
    pageSize,
    statuses: statusesOf(this.statusChoice()),
  }));

  protected readonly calls = fundingCallPageResource(this.query);
  protected readonly items = computed(() => this.calls.value()?.items ?? []);
  protected readonly total = computed(() => this.calls.value()?.total ?? 0);
  protected readonly first = computed(() => (this.query().page - 1) * pageSize);
  protected readonly emptyKey = computed(() => emptyKeys[this.statusChoice()]);

  protected readonly filter = form(linkedSignal(() => ({ status: this.statusChoice() })));
  protected readonly statusOptions = translatedOptions(statusChoices, statusChoiceKey);

  protected filterByStatus(status: StatusChoice): void {
    void this.router.navigate([], { queryParams: { status }, queryParamsHandling: 'merge' });
  }

  protected showPage(event: TableLazyLoadEvent): void {
    const page = Math.floor((event.first ?? 0) / pageSize) + 1;
    this.query.update((query) => ({ ...query, page }));
  }
}
