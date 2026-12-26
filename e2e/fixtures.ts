import { test as base, expect, Page, Route } from '@playwright/test';
import { components } from '../src/app/api/schema';

export { expect };

// Transloco shows a missing key as the key itself and only warns in the console, so a journey
// fails on that warning instead.
export const test = base.extend<{ translationsComplete: void }>({
  translationsComplete: [
    async ({ page }, use) => {
      const missing: string[] = [];
      page.on('console', (message) => {
        if (message.text().includes('Missing translation')) {
          missing.push(message.text());
        }
      });
      await use();
      expect(missing).toEqual([]);
    },
    { auto: true },
  ],
});

export type Application = components['schemas']['Application'];
export type ApplicationPage = components['schemas']['ApplicationPage'];
export type Assessment = components['schemas']['Assessment'];
export type AssessmentRequest = components['schemas']['AssessmentRequest'];
export type Decision = components['schemas']['Decision'];
export type FundingCall = components['schemas']['FundingCall'];
type FundingCallPage = components['schemas']['FundingCallPage'];
export type HistoryEntryCollection = components['schemas']['HistoryEntryCollection'];
export type InformationRequest = components['schemas']['InformationRequest'];
export type Organisation = components['schemas']['Organisation'];
export type ProjectProposal = components['schemas']['ProjectProposal'];
export type SupportingDocument = components['schemas']['SupportingDocument'];
type Problem = components['schemas']['InputValidationProblem'];
type Role = components['schemas']['Role'];

export const fundingCall: FundingCall = {
  id: '8a1f0c2e-1d3b-4c5a-9e7f-0a1b2c3d4e5f',
  reference: 'BUURT-2026',
  title: { nl: 'Buurtprojecten 2026', fr: 'Projets de quartier 2026' },
  purpose: {
    nl: 'Voor projecten waarmee buurtbewoners elkaar leren kennen.',
    fr: "Pour des projets qui rapprochent les habitants d'un quartier.",
  },
  conditions: [
    {
      id: '5b1d0c3e-0001-4a5b-8c6d-7e8f9a0b1c2d',
      text: {
        nl: 'Het project vindt plaats in Brussel.',
        fr: 'Le projet se déroule à Bruxelles.',
      },
    },
    {
      id: '5b1d0c3e-0002-4a5b-8c6d-7e8f9a0b1c2d',
      text: {
        nl: 'De activiteiten zijn gratis voor de deelnemers.',
        fr: 'Les activités sont gratuites pour les participants.',
      },
    },
  ],
  opensAt: '2026-01-01T07:00:00Z',
  closesAt: '2099-12-31T22:59:59Z',
  maxAmountPerApplication: 15000,
  totalBudget: 60000,
  committedBudget: 17500,
  remainingBudget: 42500,
};

export const organisation: Organisation = {
  id: '0f1e2d3c-4b5a-4968-8776-655443322110',
  enterpriseNumber: '0123456749',
  name: 'Buurtwerk Sint-Jan vzw',
  legalForm: 'VZW_ASBL',
};

export const proposal: ProjectProposal = {
  title: 'Samen tuinieren in de wijk',
  description: 'Een gedeelde moestuin voor de buurtbewoners.',
  requestedAmount: 8000,
  totalProjectBudget: 12000,
  language: 'NL',
};

export function aDraft(changes: Partial<Application> = {}): Application {
  return {
    id: 'c0a80101-0000-4000-8000-000000000042',
    reference: 'CG-2026-000042',
    fundingCallId: fundingCall.id,
    organisationId: organisation.id,
    ownApplication: true,
    status: 'DRAFT',
    proposal,
    documents: [],
    createdAt: '2026-11-23T15:00:00Z',
    updatedAt: '2026-11-23T15:00:00Z',
    ...changes,
  };
}

export function aSubmittedApplication(changes: Partial<Application> = {}): Application {
  return aDraft({
    status: 'SUBMITTED',
    documents: [aDocument('begroting.pdf')],
    submittedAt: '2026-11-24T11:00:00Z',
    ...changes,
  });
}

export function aSubmittedApplicationOfSomeoneElse(
  changes: Partial<Application> = {},
): Application {
  return aSubmittedApplication({ ownApplication: false, ...changes });
}

export function anApprovalAssessment(): Assessment {
  return {
    conditionChecks: fundingCall.conditions.map(({ id }) => ({ conditionId: id, met: true })),
    eligible: true,
    recommendation: 'APPROVE',
    proposedAmount: 7500,
    comment: 'Sterk buurtproject met een realistische begroting.',
    assessedAt: '2026-11-24T14:00:00Z',
  };
}

export function aSummaryOf(application: Application): ApplicationPage['items'][number] {
  return {
    id: application.id,
    reference: application.reference,
    fundingCallId: application.fundingCallId,
    organisationId: application.organisationId,
    organisationName: organisation.name,
    status: application.status,
    projectTitle: application.proposal.title,
    requestedAmount: application.proposal.requestedAmount,
    submittedAt: application.submittedAt,
    replyBy:
      application.status === 'INFORMATION_REQUESTED'
        ? application.informationRequest?.replyBy
        : undefined,
    updatedAt: application.updatedAt,
  };
}

export function aDocument(fileName: string): SupportingDocument {
  return {
    id: `document-${fileName}`,
    fileName,
    sizeInBytes: 245760,
    uploadedAt: '2026-11-24T10:00:00Z',
  };
}

export function aProblem(type: string, status: number, issues: Problem['issues'] = []): Problem {
  return { type: `urn:problem-type:${type}`, status, issues };
}

export function aPageOf(...items: ApplicationPage['items']): ApplicationPage {
  return {
    items,
    page: 1,
    pageSize: 20,
    total: items.length,
    self: 'https://api.test/api/v1/applications?page=1&pageSize=20',
  };
}

export function aFundingCallPageOf(...items: FundingCallPage['items']): FundingCallPage {
  return {
    items,
    page: 1,
    pageSize: 20,
    total: items.length,
    self: 'https://api.test/api/v1/fundingCalls?page=1&pageSize=20',
  };
}

// Keeps to the statuses asked for, like the API.
export function listOf(applications: () => Application[]): Handler {
  return (route) => {
    const statuses = new URL(route.request().url()).searchParams.getAll('status');
    const matching = applications().filter(
      ({ status }) => statuses.length === 0 || statuses.includes(status),
    );
    return route.fulfill({ json: aPageOf(...matching.map(aSummaryOf)) });
  };
}

export type Handler = (route: Route) => Promise<void>;

export function signedInAs(...roles: Role[]): Record<string, Handler> {
  return { 'GET /api/v1/me': json({ id: '3f1c2b7e-5a4d-4c3b-9e2f-1a0b9c8d7e6f', roles }) };
}

// The app only starts with a valid /config.json; the fake session ignores the Entra values.
// Everyone is an applicant unless the handlers say otherwise with signedInAs.
export async function mockApi(page: Page, handlers: Record<string, Handler>): Promise<void> {
  const allHandlers = { ...signedInAs('APPLICANT'), ...handlers };
  await page.route('**/config.json', (route) =>
    route.fulfill({
      json: {
        primeUiLicenseKey: '',
        apiBaseUrl: '',
        entra: {
          tenantId: 'e2e',
          clientId: 'e2e',
          apiScope: 'api://e2e/civicgrant-api-e2e/access_as_user',
        },
      },
    }),
  );
  await page.route('**/api/v1/**', async (route) => {
    const request = route.request();
    const key = `${request.method()} ${new URL(request.url()).pathname}`;
    const handler = allHandlers[key];
    if (handler) {
      await handler(route);
    } else {
      await problem(route, aProblem('belgif:resourceNotFound', 404));
    }
  });
}

export function json(body: unknown, status = 200): Handler {
  return (route) => route.fulfill({ status, json: body });
}

export function problem(route: Route, body: Problem): Promise<void> {
  return route.fulfill({
    status: body.status ?? 400,
    contentType: 'application/problem+json',
    body: JSON.stringify(body),
  });
}

export function aHistoryOf(...items: HistoryEntryCollection['items']): HistoryEntryCollection {
  return { items };
}

export function referenceData(): Record<string, Handler> {
  const draft = aDraft();
  return {
    [`GET /api/v1/fundingCalls/${fundingCall.id}`]: json(fundingCall),
    [`GET /api/v1/organisations/${organisation.id}`]: json(organisation),
    [`GET /api/v1/applications/${draft.id}/history`]: json(
      aHistoryOf({ step: 'CREATED', occurredAt: draft.createdAt }),
    ),
  };
}
