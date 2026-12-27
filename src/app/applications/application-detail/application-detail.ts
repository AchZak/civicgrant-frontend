import { ViewportScroller } from '@angular/common';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { form, FormRoot } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Refresh } from '@primeicons/angular/refresh';
import { Save } from '@primeicons/angular/save';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { Skeleton } from 'primeng/skeleton';
import { problemFrom } from '../../api/http-problem';
import { CurrentUser } from '../../auth/current-user';
import { fundingCallResource } from '../../funding-calls/funding-calls-api';
import { fundingCallState } from '../../funding-calls/submission-period';
import { CurrentLanguage } from '../../language/current-language';
import { formatEnterpriseNumber } from '../../organisations/enterprise-number';
import { legalFormKey } from '../../organisations/legal-form';
import { organisationResource } from '../../organisations/organisations-api';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { Detail } from '../../shared/detail/detail';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { Notice } from '../../shared/notice/notice';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageSkeleton } from '../../shared/page-skeleton/page-skeleton';
import { Panel } from '../../shared/panel/panel';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import { ApplicationAppeal } from '../application-appeal/application-appeal';
import { ApplicationAssessment } from '../application-assessment/application-assessment';
import { ApplicationDecision } from '../application-decision/application-decision';
import { ApplicationStatusTag } from '../application-status-tag/application-status-tag';
import {
  applicationHistoryResource,
  applicationResource,
  ApplicationsApi,
  ApplicationStatus,
  assessmentResource,
  decisionResource,
} from '../applications-api';
import { ApplicationDocuments } from '../application-documents/application-documents';
import { ApplicationInformationRequest } from '../application-information-request/application-information-request';
import { ApplicationProgress } from '../application-progress/application-progress';
import { ApplicationSubmission } from '../application-submission/application-submission';
import { ApplicationTimeline } from '../application-timeline/application-timeline';
import { DecisionForm } from '../decision-form/decision-form';
import { InformationRequestForm } from '../information-request-form/information-request-form';
import { isReadyToAssess, submittedDocuments } from '../information-request';
import {
  emptyProposal,
  languageKey,
  proposalFieldOfCode,
  proposalFields,
  proposalModelOf,
  proposalOf,
  proposalSchema,
  sameProposal,
} from '../proposal';
import { ProposalForm } from '../proposal-form/proposal-form';

const assessedStatuses: readonly ApplicationStatus[] = ['ASSESSED', 'APPROVED', 'REJECTED'];
const statusesStaffWorkOn: readonly ApplicationStatus[] = [
  'SUBMITTED',
  'INFORMATION_REQUESTED',
  'ASSESSED',
];

@Component({
  imports: [
    FormRoot,
    RouterLink,
    TranslocoDirective,
    Refresh,
    Save,
    ButtonDirective,
    ButtonLabel,
    Notice,
    Skeleton,
    BusyIcon,
    Detail,
    FormErrors,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
    PageBody,
    PageHeader,
    PageSkeleton,
    Panel,
    ApplicationStatusTag,
    ApplicationAppeal,
    ApplicationAssessment,
    ApplicationDecision,
    ApplicationDocuments,
    ApplicationInformationRequest,
    ApplicationProgress,
    ApplicationSubmission,
    ApplicationTimeline,
    DecisionForm,
    InformationRequestForm,
    ProposalForm,
  ],
  selector: 'app-application-detail',
  templateUrl: './application-detail.html',
})
export class ApplicationDetail {
  readonly applicationId = input.required<string>();

  private readonly api = inject(ApplicationsApi);
  private readonly user = inject(CurrentUser);
  private readonly viewport = inject(ViewportScroller);

  protected readonly application = applicationResource(this.applicationId);
  protected readonly history = applicationHistoryResource(this.applicationId);
  // A resource that failed throws from value(), so every read checks hasValue() first.
  protected readonly fundingCall = fundingCallResource(() =>
    this.application.hasValue() ? this.application.value().fundingCallId : undefined,
  );
  protected readonly organisation = organisationResource(() =>
    this.application.hasValue() ? this.application.value().organisationId : undefined,
  );
  private readonly status = computed(() =>
    this.application.hasValue() ? this.application.value().status : undefined,
  );
  private readonly assessed = computed(() => {
    const status = this.status();
    return status !== undefined && assessedStatuses.includes(status);
  });

  // Someone can be staff and apply too, so what they may do here depends on whose application it is.
  private readonly ownApplication = computed(
    () => this.application.hasValue() && this.application.value().ownApplication,
  );
  protected readonly conflictOfInterest = computed(() => {
    const status = this.status();
    return (
      this.user.isStaff() &&
      this.ownApplication() &&
      status !== undefined &&
      statusesStaffWorkOn.includes(status)
    );
  });

  // Applicants never see the assessment; the API refuses it to them.
  private readonly seesAssessment = computed(
    () => this.user.isStaff() && !this.ownApplication() && this.assessed(),
  );
  protected readonly assessment = assessmentResource(() =>
    this.seesAssessment() ? this.applicationId() : undefined,
  );
  protected readonly showsAssessment = computed(
    () =>
      this.seesAssessment() ||
      (this.user.isAssessor() &&
        !this.ownApplication() &&
        this.application.hasValue() &&
        isReadyToAssess(this.application.value())),
  );
  // An application gets one request for information at most.
  protected readonly canRequestInformation = computed(
    () =>
      this.user.isAssessor() &&
      !this.ownApplication() &&
      this.application.hasValue() &&
      this.application.value().status === 'SUBMITTED' &&
      this.application.value().informationRequest === undefined,
  );
  // The form starts from the assessor's amount, so it waits for the assessment.
  protected readonly canDecide = computed(
    () =>
      this.user.isDecisionMaker() &&
      !this.ownApplication() &&
      this.status() === 'ASSESSED' &&
      this.assessment.hasValue(),
  );

  protected readonly approved = computed(() => this.status() === 'APPROVED');
  private readonly rejected = computed(() => this.status() === 'REJECTED');
  protected readonly decided = computed(() => this.approved() || this.rejected());
  protected readonly decision = decisionResource(() =>
    this.decided() ? this.applicationId() : undefined,
  );
  protected readonly grantedAmount = computed(() =>
    this.decision.hasValue() ? this.decision.value().grantedAmount : undefined,
  );
  protected readonly showsAppeal = computed(() => this.ownApplication() && this.rejected());

  protected readonly isDraft = computed(() => this.status() === 'DRAFT');
  protected readonly canReply = computed(
    () => this.ownApplication() && this.status() === 'INFORMATION_REQUESTED',
  );
  // While the applicant replies, the panel with the question shows what they add.
  protected readonly documents = computed(() => {
    if (!this.application.hasValue()) {
      return [];
    }
    const application = this.application.value();
    return this.canReply() ? submittedDocuments(application) : application.documents;
  });
  protected readonly cap = computed(() =>
    this.fundingCall.hasValue() ? this.fundingCall.value().maxAmountPerApplication : undefined,
  );
  protected readonly remainingBudget = computed(() =>
    this.fundingCall.hasValue() ? this.fundingCall.value().remainingBudget : undefined,
  );
  protected readonly eligible = computed(
    () => this.assessment.hasValue() && this.assessment.value().eligible,
  );
  protected readonly proposedAmount = computed(() =>
    this.assessment.hasValue() ? this.assessment.value().proposedAmount : undefined,
  );
  private readonly callState = computed(() =>
    this.fundingCall.hasValue() ? fundingCallState(this.fundingCall.value()) : undefined,
  );
  protected readonly callClosed = computed(() => this.callState() === 'CLOSED');
  protected readonly budgetUsedUp = computed(() => this.callState() === 'BUDGET_USED_UP');
  protected readonly editable = computed(
    () => this.isDraft() && !this.callClosed() && !this.budgetUsedUp(),
  );
  protected readonly saved = signal(false);
  protected readonly concurrentUpdate = signal(false);
  protected readonly justSubmitted = signal(false);

  // Adding a PDF loads the application again: what isn't saved yet stays while the proposal is the same.
  private readonly savedProposal = computed(
    () =>
      this.application.hasValue()
        ? proposalModelOf(this.application.value().proposal)
        : emptyProposal(),
    { equal: sameProposal },
  );
  private readonly proposal = linkedSignal(this.savedProposal);

  protected readonly proposalForm = form(this.proposal, proposalSchema(this.cap), {
    submission: resubmittable({
      action: async (fields) => {
        const proposal = proposalOf(fields().value());
        if (!proposal) {
          return undefined;
        }
        this.saved.set(false);
        this.concurrentUpdate.set(false);
        try {
          await this.api.editProposal(this.applicationId(), proposal);
          fields().reset();
          this.application.reload();
          this.saved.set(true);
          return undefined;
        } catch (error) {
          this.concurrentUpdate.set(problemFrom(error).code === 'concurrentUpdate');
          return serverErrors(error, proposalFields(fields), proposalFieldOfCode());
        }
      },
    }),
  });

  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
  protected readonly languageKey = languageKey;
  protected readonly legalFormKey = legalFormKey;
  protected readonly formatEnterpriseNumber = formatEnterpriseNumber;

  constructor() {
    warnIfUnsaved(this.proposalForm);
  }

  // The e-mail step comes a few seconds after the step itself, so it shows on a later visit.
  protected onSubmitted(): void {
    this.justSubmitted.set(true);
    this.application.reload();
    this.history.reload();
  }

  protected onStepTaken(): void {
    this.application.reload();
    this.history.reload();
  }

  // An approval takes the grant from the call's budget, so its remaining budget changes too.
  protected onDecided(): void {
    this.application.reload();
    this.history.reload();
    this.fundingCall.reload();
    // The form sits at the bottom, the outcome shows at the top.
    this.viewport.scrollToPosition([0, 0]);
  }

  protected reload(): void {
    this.concurrentUpdate.set(false);
    this.proposalForm().reset(this.savedProposal());
    this.application.reload();
  }
}
