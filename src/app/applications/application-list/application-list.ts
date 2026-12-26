import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Params, Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translateSignal } from '@jsverse/transloco';
import { Plus } from '@primeicons/angular/plus';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { Select } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { CurrentUser } from '../../auth/current-user';
import {
  fundingCallPageResource,
  fundingCallResource,
  FundingCallSummary,
  maxPageSize,
} from '../../funding-calls/funding-calls-api';
import { LastDayPipe } from '../../funding-calls/last-day-pipe';
import { CurrentLanguage } from '../../language/current-language';
import { Option, translatedOptions } from '../../language/translated-options';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { FormRow } from '../../shared/form-row/form-row';
import { MoneyPipe } from '../../shared/money-pipe';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { latestValue } from '../../shared/paged-list/latest-value';
import { PagedList } from '../../shared/paged-list/paged-list';
import { defaultPageSize, pageOf, pageSizeOf } from '../../shared/paged-list/paging';
import { Panel } from '../../shared/panel/panel';
import { ApplicationStatusTag } from '../application-status-tag/application-status-tag';
import { applicationPageResource, ApplicationsQuery } from '../applications-api';
import {
  isWaiting,
  StatusChoice,
  statusChoiceKey,
  statusChoiceOf,
  statusChoices,
  statusesOf,
} from '../status-choice';

const all = 'ALL';

// One list for everyone, like the API's: applicants see their own, staff every submitted one.
@Component({
  imports: [
    NgTemplateOutlet,
    FormField,
    RouterLink,
    TranslocoDirective,
    ButtonDirective,
    ButtonLabel,
    Plus,
    Select,
    TableModule,
    BrusselsDatePipe,
    EmptyState,
    FormRow,
    LastDayPipe,
    MoneyPipe,
    PageBody,
    PagedList,
    PageHeader,
    Panel,
    ApplicationStatusTag,
  ],
  selector: 'app-application-list',
  templateUrl: './application-list.html',
})
export class ApplicationList {
  readonly status = input<string>();
  readonly fundingCallId = input<string>();
  readonly page = input(1, { transform: pageOf });
  readonly pageSize = input(defaultPageSize, { transform: pageSizeOf });

  private readonly router = inject(Router);
  private readonly titleLanguage = inject(CurrentLanguage).localizedTextLanguage;

  protected readonly user = inject(CurrentUser);

  // Staff start on the work that waits for them.
  private readonly statusChoice = computed<StatusChoice>(() => {
    if (!this.user.isStaff()) {
      return all;
    }
    return statusChoiceOf(this.status()) ?? (this.user.isAssessor() ? 'TO_ASSESS' : 'ASSESSED');
  });
  private readonly fundingCallFilter = computed(() =>
    this.user.isStaff() ? this.fundingCallId() || undefined : undefined,
  );
  protected readonly longestWaitingFirst = computed(() => isWaiting(this.statusChoice()));
  private readonly query = computed<ApplicationsQuery>(() => ({
    page: this.page(),
    pageSize: this.pageSize(),
    sort: this.longestWaitingFirst() ? 'submittedAt' : '-updatedAt',
    statuses: statusesOf(this.statusChoice()),
    fundingCallId: this.fundingCallFilter(),
  }));

  protected readonly applications = applicationPageResource(this.query);
  protected readonly shown = latestValue(this.applications);
  protected readonly texts = computed(() => {
    if (!this.user.isStaff()) {
      return {
        heading: 'applications.list.mine.heading',
        intro: 'applications.list.mine.intro',
        empty: 'applications.list.mine.empty',
      };
    }
    const unfiltered = this.statusChoice() === all && this.fundingCallFilter() === undefined;
    return {
      heading: 'applications.list.all.heading',
      intro: this.longestWaitingFirst()
        ? 'applications.list.all.introWaiting'
        : 'applications.list.all.intro',
      empty: unfiltered ? 'applications.list.all.empty' : 'applications.list.all.emptyFilter',
    };
  });

  protected readonly filter = form(
    linkedSignal(() => ({
      status: this.statusChoice(),
      fundingCallId: this.fundingCallFilter() ?? all,
    })),
  );
  protected readonly statusOptions = translatedOptions(statusChoices, statusChoiceKey);

  // Nobody can apply to a call before it opens, so upcoming calls have no applications.
  private readonly firstCalls = fundingCallPageResource(() =>
    this.user.isStaff()
      ? { page: 1, pageSize: maxPageSize, statuses: ['OPEN', 'CLOSED'] }
      : undefined,
  );
  // The URL can name a call that isn't among those first hundred.
  private readonly otherCall = fundingCallResource(() => {
    const id = this.fundingCallFilter();
    const missing =
      this.firstCalls.hasValue() && !this.firstCalls.value().items.some((call) => call.id === id);
    return missing ? id : undefined;
  });
  private readonly allFundingCallsLabel = translateSignal(
    'applications.list.filter.allFundingCalls',
  );
  protected readonly fundingCallOptions = computed<Option<string>[]>(() => {
    const calls = [
      ...(this.firstCalls.hasValue() ? this.firstCalls.value().items : []),
      ...(this.otherCall.hasValue() ? [this.otherCall.value()] : []),
    ];
    return [
      { label: this.allFundingCallsLabel(), value: all },
      ...calls.map((call) => ({ label: this.fundingCallLabel(call), value: call.id })),
    ];
  });

  protected filterByStatus(choice: StatusChoice): void {
    this.filterBy({ status: choice });
  }

  protected filterByFundingCall(choice: string): void {
    this.filterBy({ fundingCallId: choice === all ? null : choice });
  }

  private filterBy(queryParams: Params): void {
    void this.router.navigate([], {
      queryParams: { ...queryParams, page: null },
      queryParamsHandling: 'merge',
    });
  }

  private fundingCallLabel(call: FundingCallSummary): string {
    return `${call.reference} – ${call.title[this.titleLanguage()]}`;
  }
}
