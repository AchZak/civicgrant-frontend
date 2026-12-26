import { components } from '../api/schema';
import {
  Application,
  ApplicationSort,
  ApplicationsQuery,
  ApplicationSummary,
  Assessment,
  AssessmentRequest,
  Decision,
  DecisionRequest,
  HistoryEntry,
  HistoryStep,
  InformationReplyRequest,
  ProjectProposal,
  RequestInformationRequest,
} from '../applications/applications-api';
import { documentsOfReply } from '../applications/information-request';
import { Role } from '../auth/current-user';
import { LegalForm } from '../organisations/organisations-api';
import { DemoFundingCalls } from './demo-funding-calls';
import { DemoOrganisations } from './demo-organisations';
import { pageOf } from './demo-page';
import { ApplicationFile, DemoState } from './demo-state';
import { notFound, refuseIf } from './refusal';

type ApplicationPage = components['schemas']['ApplicationPage'];
type CreateApplicationRequest = components['schemas']['CreateApplicationRequest'];

const nonProfits: readonly LegalForm[] = ['VZW_ASBL', 'IVZW_AISBL', 'FOUNDATION'];
const maxNewDocuments = 10;
const secondsUntilEmail = 4;

// Only what the forms let through is checked here; every other rule lives in the backend.
export class DemoApplications {
  private readonly fundingCalls: DemoFundingCalls;
  private readonly organisations: DemoOrganisations;

  constructor(
    private readonly state: DemoState,
    private readonly role: Role,
    private readonly now: Date,
  ) {
    this.fundingCalls = new DemoFundingCalls(state, now);
    this.organisations = new DemoOrganisations(state);
  }

  list({ page, pageSize, sort, statuses, fundingCallId }: ApplicationsQuery): ApplicationPage {
    const wanted = this.visibleFiles()
      .map(({ application }) => this.summaryOf(application))
      .filter(({ status }) => statuses.length === 0 || statuses.includes(status))
      .filter((summary) => fundingCallId === undefined || summary.fundingCallId === fundingCallId)
      .sort((one, other) => inOrder(one, other, sort));
    return pageOf(wanted, page, pageSize, '/api/v1/applications');
  }

  get(id: string): Application {
    return this.seen(this.file(id).application);
  }

  assessment(id: string): Assessment {
    return present(this.file(id).assessment);
  }

  decision(id: string): Decision {
    return present(this.file(id).decision);
  }

  history(id: string): HistoryEntry[] {
    return this.file(id)
      .history.filter(({ occurredAt }) => Date.parse(occurredAt) <= this.now.getTime())
      .sort((one, other) => Date.parse(one.occurredAt) - Date.parse(other.occurredAt));
  }

  create({ fundingCallId, organisationId, proposal }: CreateApplicationRequest): Application {
    const { legalForm } = this.organisations.get(organisationId);
    refuseIf(!nonProfits.includes(legalForm), 'legalFormNotEligible');
    checkAmounts(proposal);
    const now = this.now.toISOString();
    const number = `${this.state.applications.length + 1}`.padStart(6, '0');
    const application: Application = {
      id: crypto.randomUUID(),
      reference: `CG-${this.now.getFullYear()}-${number}`,
      fundingCallId,
      organisationId,
      ownApplication: true,
      status: 'DRAFT',
      proposal,
      documents: [],
      createdAt: now,
      updatedAt: now,
    };
    this.state.applications.push({
      application,
      history: [{ step: 'CREATED', occurredAt: now }],
    });
    return application;
  }

  editProposal(id: string, proposal: ProjectProposal): Application {
    checkAmounts(proposal);
    return this.change(id, { proposal });
  }

  attachDocument(id: string, file: File): Application {
    const { application } = this.file(id);
    const newDocuments = documentsOfReply(application);
    const newNames = newDocuments.map(({ fileName }) => fileName.toLowerCase());
    refuseIf(newDocuments.length >= maxNewDocuments, 'tooManyDocuments');
    refuseIf(file.size === 0, 'documentEmpty');
    refuseIf(newNames.includes(file.name.toLowerCase()), 'documentAlreadyAttached');
    const document = {
      id: crypto.randomUUID(),
      fileName: file.name,
      sizeInBytes: file.size,
      uploadedAt: this.now.toISOString(),
    };
    return this.change(id, { documents: [...application.documents, document] });
  }

  removeDocument(id: string, documentId: string): Application {
    const { documents } = this.file(id).application;
    return this.change(id, {
      documents: documents.filter((document) => document.id !== documentId),
    });
  }

  submit(id: string): Application {
    this.addStep(id, 'SUBMITTED', 'RECEIPT_EMAILED');
    return this.change(id, { status: 'SUBMITTED', submittedAt: this.now.toISOString() });
  }

  requestInformation(id: string, request: RequestInformationRequest): Application {
    this.addStep(id, 'INFORMATION_REQUESTED', 'INFORMATION_REQUEST_EMAILED');
    return this.change(id, {
      status: 'INFORMATION_REQUESTED',
      informationRequest: { ...request, requestedAt: this.now.toISOString() },
    });
  }

  reply(id: string, { answer }: InformationReplyRequest): Application {
    const informationRequest = present(this.file(id).application.informationRequest);
    this.addStep(id, 'INFORMATION_PROVIDED');
    return this.change(id, {
      status: 'SUBMITTED',
      informationRequest: {
        ...informationRequest,
        reply: { answer, repliedAt: this.now.toISOString() },
      },
    });
  }

  assess(id: string, request: AssessmentRequest): Application {
    const eligible = request.conditionChecks.every(({ met }) => met);
    if (request.recommendation === 'APPROVE') {
      refuseIf(!eligible, 'approvalRecommendationRequiresEligibility');
      refuseIf((request.proposedAmount ?? 0) <= 0, 'proposedAmountNotPositive');
    }
    this.file(id).assessment = { ...request, eligible, assessedAt: this.now.toISOString() };
    this.addStep(id, 'ASSESSED');
    return this.change(id, { status: 'ASSESSED' });
  }

  decide(id: string, request: DecisionRequest): Application {
    const file = this.file(id);
    if (request.outcome === 'APPROVED') {
      refuseIf(!present(file.assessment).eligible, 'ineligibleApplicationCannotBeApproved');
      this.commitGrant(file.application.fundingCallId, request.grantedAmount ?? 0);
    }
    file.decision = { ...request, decidedAt: this.now.toISOString() };
    this.addStep(id, request.outcome, 'DECISION_EMAILED');
    return this.change(id, { status: request.outcome });
  }

  private commitGrant(fundingCallId: string, amount: number): void {
    const call = this.fundingCalls.get(fundingCallId);
    refuseIf(amount <= 0, 'grantedAmountNotPositive');
    refuseIf(amount > call.remainingBudget, 'grantExceedsRemainingBudget');
    call.committedBudget = toCents(call.committedBudget + amount);
    call.remainingBudget = toCents(call.totalBudget - call.committedBudget);
  }

  private visibleFiles(): ApplicationFile[] {
    return this.state.applications.filter(({ application }) =>
      this.role === 'APPLICANT' ? application.ownApplication : application.status !== 'DRAFT',
    );
  }

  private file(id: string): ApplicationFile {
    return present(this.visibleFiles().find(({ application }) => application.id === id));
  }

  private seen(application: Application): Application {
    return { ...application, ownApplication: this.role === 'APPLICANT' };
  }

  private change(id: string, changes: Partial<Application>): Application {
    const { application } = this.file(id);
    return this.seen(Object.assign(application, changes, { updatedAt: this.now.toISOString() }));
  }

  private addStep(id: string, step: HistoryStep, email?: HistoryStep): void {
    const { history } = this.file(id);
    history.push({ step, occurredAt: this.now.toISOString() });
    if (email !== undefined) {
      const sentAt = new Date(this.now.getTime() + secondsUntilEmail * 1000);
      history.push({ step: email, occurredAt: sentAt.toISOString() });
    }
  }

  private summaryOf(application: Application): ApplicationSummary {
    const { status, proposal, informationRequest } = application;
    return {
      id: application.id,
      reference: application.reference,
      fundingCallId: application.fundingCallId,
      organisationId: application.organisationId,
      organisationName: this.organisations.get(application.organisationId).name,
      status,
      projectTitle: proposal.title,
      requestedAmount: proposal.requestedAmount,
      submittedAt: application.submittedAt,
      replyBy: status === 'INFORMATION_REQUESTED' ? informationRequest?.replyBy : undefined,
      updatedAt: application.updatedAt,
    };
  }
}

function present<T>(value: T | undefined): T {
  if (value === undefined) {
    throw notFound();
  }
  return value;
}

function checkAmounts({ requestedAmount, totalProjectBudget }: ProjectProposal): void {
  refuseIf(requestedAmount <= 0, 'requestedAmountNotPositive');
  refuseIf(requestedAmount > totalProjectBudget, 'requestedAmountExceedsProjectBudget');
}

function inOrder(
  one: ApplicationSummary,
  other: ApplicationSummary,
  sort: ApplicationSort,
): number {
  return sort === 'submittedAt'
    ? Date.parse(one.submittedAt ?? '') - Date.parse(other.submittedAt ?? '')
    : Date.parse(other.updatedAt) - Date.parse(one.updatedAt);
}

function toCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}
