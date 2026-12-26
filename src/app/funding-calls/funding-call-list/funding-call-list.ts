import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Plus } from '@primeicons/angular/plus';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { CurrentUser } from '../../auth/current-user';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { defaultPageSize, pageOf, pageSizeOf } from '../../shared/paged-list/paging';
import { Panel } from '../../shared/panel/panel';
import { FundingCallCards } from '../funding-call-cards/funding-call-cards';
import { FundingCallTable } from '../funding-call-table/funding-call-table';

const applicantTexts = {
  heading: 'fundingCalls.list.open.heading',
  intro: 'fundingCalls.list.open.intro',
};

const staffTexts = {
  heading: 'fundingCalls.list.all.heading',
  intro: 'fundingCalls.list.all.intro',
};

const managerTexts = {
  heading: 'fundingCalls.list.all.heading',
  intro: 'fundingCalls.list.all.managerIntro',
};

// Applicants choose a call to apply to, so they get cards; staff and programme managers compare
// every call, so they get a table.
@Component({
  imports: [
    RouterLink,
    TranslocoDirective,
    ButtonDirective,
    ButtonLabel,
    Plus,
    PageBody,
    PageHeader,
    Panel,
    FundingCallCards,
    FundingCallTable,
  ],
  selector: 'app-funding-call-list',
  templateUrl: './funding-call-list.html',
})
export class FundingCallList {
  readonly status = input<string>();
  readonly page = input(1, { transform: pageOf });
  readonly pageSize = input(defaultPageSize, { transform: pageSizeOf });

  protected readonly user = inject(CurrentUser);
  protected readonly texts = computed(() => {
    if (this.user.isProgrammeManager()) {
      return managerTexts;
    }
    return this.user.followsEveryFundingCall() ? staffTexts : applicantTexts;
  });
}
