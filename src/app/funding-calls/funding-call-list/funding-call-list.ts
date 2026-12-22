import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Plus } from '@primeicons/angular/plus';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { CurrentUser } from '../../auth/current-user';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { Panel } from '../../shared/panel/panel';
import { FundingCallCards } from '../funding-call-cards/funding-call-cards';
import { FundingCallTable } from '../funding-call-table/funding-call-table';
import { FundingCallStatus } from '../funding-calls-api';

const sections: readonly { status: FundingCallStatus; heading: string }[] = [
  { status: 'OPEN', heading: 'fundingCalls.list.sections.open' },
  { status: 'UPCOMING', heading: 'fundingCalls.list.sections.upcoming' },
  { status: 'CLOSED', heading: 'fundingCalls.list.sections.closed' },
];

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

// Applicants see the calls they can apply to; staff and programme managers follow every call,
// staff in tables since they come to look a call up.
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
  protected readonly user = inject(CurrentUser);
  protected readonly sections = sections;
  protected readonly texts = computed(() => {
    if (this.user.isProgrammeManager()) {
      return managerTexts;
    }
    return this.user.followsEveryFundingCall() ? staffTexts : applicantTexts;
  });
}
