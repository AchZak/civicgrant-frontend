import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { FilePlus } from '@primeicons/angular/file-plus';
import { Language } from '@primeicons/angular/language';
import { List } from '@primeicons/angular/list';
import { Pencil } from '@primeicons/angular/pencil';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { CurrentUser } from '../../auth/current-user';
import { CurrentLanguage } from '../../language/current-language';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { Notice } from '../../shared/notice/notice';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageSkeleton } from '../../shared/page-skeleton/page-skeleton';
import { Panel } from '../../shared/panel/panel';
import { FundingCallBudgetMeter } from '../funding-call-budget-meter/funding-call-budget-meter';
import { FundingCallConditions } from '../funding-call-conditions/funding-call-conditions';
import { FundingCallStatusTag } from '../funding-call-status-tag/funding-call-status-tag';
import { FundingCallTimeLeft } from '../funding-call-time-left/funding-call-time-left';
import { fundingCallResource } from '../funding-calls-api';
import { LastDayPipe } from '../last-day-pipe';
import { acceptsApplications, fundingCallState } from '../submission-period';

const steps = [
  'fundingCalls.detail.steps.draft',
  'fundingCalls.detail.steps.submission',
  'fundingCalls.detail.steps.decision',
];

@Component({
  imports: [
    RouterLink,
    TranslocoDirective,
    FilePlus,
    Language,
    List,
    Pencil,
    ButtonDirective,
    ButtonLabel,
    Notice,
    BrusselsDatePipe,
    Detail,
    LastDayPipe,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
    PageBody,
    PageHeader,
    PageSkeleton,
    Panel,
    FundingCallBudgetMeter,
    FundingCallConditions,
    FundingCallStatusTag,
    FundingCallTimeLeft,
  ],
  selector: 'app-funding-call-detail',
  templateUrl: './funding-call-detail.html',
})
export class FundingCallDetail {
  readonly fundingCallId = input.required<string>();

  protected readonly user = inject(CurrentUser);
  protected readonly call = fundingCallResource(this.fundingCallId);
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
  protected readonly canApply = computed(
    () => this.user.isApplicant() && this.call.hasValue() && acceptsApplications(this.call.value()),
  );
  protected readonly stateOf = fundingCallState;
  protected readonly steps = steps;

  private readonly router = inject(Router);

  protected apply(fundingCallId: string): void {
    void this.router.navigate(['/applications/new'], { queryParams: { fundingCallId } });
  }
}
