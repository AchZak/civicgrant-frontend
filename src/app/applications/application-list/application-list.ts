import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Params, Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translateSignal } from '@jsverse/transloco';
import { Plus } from '@primeicons/angular/plus';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { Select } from 'primeng/select';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { CurrentUser } from '../../auth/current-user';
import { FundingCall, fundingCallsResource } from '../../funding-calls/funding-calls-api';
import { CurrentLanguage } from '../../language/current-language';
import { Option, translatedOptions } from '../../language/translated-options';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { EmptyState } from '../../shared/empty-state/empty-state';
import { FormRow } from '../../shared/form-row/form-row';
import { LoadError } from '../../shared/load-error/load-error';
import { MoneyPipe } from '../../shared/money-pipe';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { Panel } from '../../shared/panel/panel';
import { applicationStatusKey } from '../application-status';
import { ApplicationStatusTag } from '../application-status-tag/application-status-tag';
import { applicationPageResource, ApplicationsQuery, ApplicationStatus } from '../applications-api';

const pageSize = 20;

const applicantTexts = {
  heading: 'applications.list.mine.heading',
  intro: 'applications.list.mine.intro',
  empty: 'applications.list.mine.empty',
};

const staffTexts = {
  heading: 'applications.list.all.heading',
  intro: 'applications.list.all.intro',
  empty: 'applications.list.all.empty',
};

// Staff never see drafts, so those are the statuses they can filter on.
const staffStatuses: readonly ApplicationStatus[] = [
  'SUBMITTED',
  'INFORMATION_REQUESTED',
  'ASSESSED',
  'APPROVED',
  'REJECTED',
];

const all = 'ALL';

type StatusChoice = ApplicationStatus | typeof all;

// One list for everyone, like the API's: applicants see their own, staff every submitted one.
@Component({
  imports: [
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
    LoadError,
    MoneyPipe,
    PageBody,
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

  private readonly router = inject(Router);
  private readonly titleLanguage = inject(CurrentLanguage).localizedTextLanguage;

  protected readonly user = inject(CurrentUser);
  protected readonly pageSize = pageSize;

  private readonly statusFilter = computed(() =>
    staffStatuses.find((status) => status === this.status()),
  );
  private readonly fundingCallFilter = computed(() =>
    this.user.isStaff() ? this.fundingCallId() || undefined : undefined,
  );
  private readonly query = linkedSignal<ApplicationsQuery>(() => ({
    page: 1,
    pageSize,
    status: this.statusFilter(),
    fundingCallId: this.fundingCallFilter(),
  }));

  protected readonly applications = applicationPageResource(this.query);
  protected readonly items = computed(() => this.applications.value()?.items ?? []);
  protected readonly total = computed(() => this.applications.value()?.total ?? 0);
  protected readonly first = computed(() => (this.query().page - 1) * this.query().pageSize);
  protected readonly texts = computed(() => (this.user.isStaff() ? staffTexts : applicantTexts));

  protected readonly filter = form(
    linkedSignal(() => ({
      status: (this.statusFilter() ?? all) as StatusChoice,
      fundingCallId: this.fundingCallFilter() ?? all,
    })),
  );
  protected readonly statusOptions = translatedOptions<StatusChoice>(
    [all, ...staffStatuses],
    (choice) =>
      choice === all ? 'applications.list.filter.allStatuses' : applicationStatusKey(choice),
  );

  // Nobody can apply to a call before it opens, so upcoming calls have no applications.
  private readonly openCalls = fundingCallsResource(() =>
    this.user.isStaff() ? 'OPEN' : undefined,
  );
  private readonly closedCalls = fundingCallsResource(() =>
    this.user.isStaff() ? 'CLOSED' : undefined,
  );
  private readonly allFundingCallsLabel = translateSignal(
    'applications.list.filter.allFundingCalls',
  );
  protected readonly fundingCallOptions = computed<Option<string>[]>(() => {
    const calls = [
      ...(this.openCalls.hasValue() ? this.openCalls.value().items : []),
      ...(this.closedCalls.hasValue() ? this.closedCalls.value().items : []),
    ];
    return [
      { label: this.allFundingCallsLabel(), value: all },
      ...calls.map((call) => ({ label: this.fundingCallLabel(call), value: call.id })),
    ];
  });

  protected filterByStatus(choice: StatusChoice): void {
    this.filterBy({ status: choice === all ? null : choice });
  }

  protected filterByFundingCall(choice: string): void {
    this.filterBy({ fundingCallId: choice === all ? null : choice });
  }

  protected showPage(event: TableLazyLoadEvent): void {
    const rows = event.rows ?? pageSize;
    this.query.update((query) => ({
      ...query,
      page: Math.floor((event.first ?? 0) / rows) + 1,
      pageSize: rows,
    }));
  }

  private filterBy(queryParams: Params): void {
    void this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }

  private fundingCallLabel(call: FundingCall): string {
    return `${call.reference} – ${call.title[this.titleLanguage()]}`;
  }
}
