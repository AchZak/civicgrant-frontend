import type { Locator, Page } from '@playwright/test';
import {
  aProblem,
  anApprovalAssessment,
  Application,
  Assessment,
  AssessmentRequest,
  aSubmittedApplication,
  aSubmittedApplicationOfSomeoneElse,
  Decision,
  expect,
  FundingCall,
  fundingCall,
  InformationRequest,
  json,
  listOf,
  mockApi,
  problem,
  referenceData,
  signedInAs,
  test,
} from './fixtures';

const notFound = aProblem('belgif:resourceNotFound', 404);

async function openAsAssessor(page: Page, application: Application): Promise<void> {
  let assessment: Assessment | undefined;
  await mockApi(page, {
    ...signedInAs('APPLICANT', 'ASSESSOR'),
    ...referenceData(),
    [`GET /api/v1/applications/${application.id}`]: (route) => route.fulfill({ json: application }),
    [`GET /api/v1/applications/${application.id}/assessment`]: (route) =>
      assessment ? route.fulfill({ json: assessment }) : problem(route, notFound),
    [`POST /api/v1/applications/${application.id}/assessment`]: (route) => {
      const request: AssessmentRequest = route.request().postDataJSON();
      const eligible = request.conditionChecks.every((check) => check.met);
      assessment = { ...request, eligible, assessedAt: '2026-11-24T15:00:00Z' };
      application = { ...application, status: 'ASSESSED' };
      return route.fulfill({ status: 201, json: assessment });
    },
    [`POST /api/v1/applications/${application.id}/informationRequest`]: (route) => {
      const informationRequest: InformationRequest = {
        ...route.request().postDataJSON(),
        requestedAt: new Date().toISOString(),
      };
      application = { ...application, status: 'INFORMATION_REQUESTED', informationRequest };
      return route.fulfill({ status: 201, json: informationRequest });
    },
  });
  await page.goto(`/applications/${application.id}`);
}

async function openAsDecisionMaker(
  page: Page,
  application: Application,
  assessment: Assessment,
): Promise<void> {
  let decision: Decision | undefined;
  await mockApi(page, {
    ...signedInAs('DECISION_MAKER'),
    ...referenceData(),
    'GET /api/v1/applications': listOf(() => [application]),
    [`GET /api/v1/applications/${application.id}`]: (route) => route.fulfill({ json: application }),
    [`GET /api/v1/applications/${application.id}/assessment`]: json(assessment),
    [`GET /api/v1/applications/${application.id}/decision`]: (route) =>
      decision ? route.fulfill({ json: decision }) : problem(route, notFound),
    [`POST /api/v1/applications/${application.id}/decision`]: (route) => {
      const recorded: Decision = {
        ...route.request().postDataJSON(),
        decidedAt: '2026-11-24T16:00:00Z',
      };
      decision = recorded;
      application = { ...application, status: recorded.outcome };
      return route.fulfill({ status: 201, json: recorded });
    },
  });
  await page.goto(`/applications/${application.id}`);
}

async function recordDecision(page: Page, motivation: string): Promise<void> {
  await page.getByLabel('Motivering').fill(motivation);
  await page.getByRole('button', { name: 'Beslissing registreren' }).click();
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Beslissing registreren' })
    .click();
}

function conditionGroup(page: Page, condition: FundingCall['conditions'][number]): Locator {
  return page.getByRole('group', { name: condition.text.nl, exact: true });
}

test('an assessor records an assessment and sees the application assessed', async ({ page }) => {
  // given
  await openAsAssessor(page, aSubmittedApplicationOfSomeoneElse());

  // when
  for (const condition of fundingCall.conditions) {
    await conditionGroup(page, condition).getByLabel('Voldaan', { exact: true }).check();
  }
  await page.getByRole('group', { name: 'Advies' }).getByLabel('Gunstig', { exact: true }).check();
  await page.getByLabel('Voorgesteld bedrag').fill('7500');
  await page.getByLabel('Toelichting').fill('Sterk buurtproject met een realistische begroting.');
  await page.getByRole('button', { name: 'Beoordeling registreren' }).click();

  // then
  await expect(page.getByText('Beoordeeld', { exact: true })).toBeVisible();
  await expect(page.getByText('Sterk buurtproject met een realistische begroting.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Beoordeling registreren' })).toBeHidden();
});

test('an assessor records that an application misses a condition and is not eligible', async ({
  page,
}) => {
  // given
  await openAsAssessor(page, aSubmittedApplicationOfSomeoneElse());

  // when
  const [first, second] = fundingCall.conditions;
  await conditionGroup(page, first).getByLabel('Niet voldaan').check();
  await conditionGroup(page, second).getByLabel('Voldaan', { exact: true }).check();
  await expect(page.getByText('dus het advies is ongunstig', { exact: false })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Advies' })).toBeHidden();
  await page.getByLabel('Toelichting').fill('Het project valt buiten de oproep.');
  await page.getByRole('button', { name: 'Beoordeling registreren' }).click();

  // then
  await expect(page.getByRole('button', { name: 'Beoordeling registreren' })).toBeHidden();
  await expect(page.getByText('Nee', { exact: true })).toBeVisible();
  await expect(page.getByText('Ongunstig', { exact: true })).toBeVisible();
  await expect(page.getByText('Het project valt buiten de oproep.')).toBeVisible();
});

test('an assessor asks for missing information and has to wait for the answer', async ({
  page,
}) => {
  // given
  await page.clock.setFixedTime('2026-11-25T09:00:00Z');
  await openAsAssessor(page, aSubmittedApplicationOfSomeoneElse());

  // when
  await page.getByRole('button', { name: 'Informatie vragen' }).click();
  await page.getByLabel('Vraag', { exact: true }).fill('Waar zijn de statuten van de vzw?');
  await page.getByRole('button', { name: 'Kies een datum' }).click();
  await page.getByRole('gridcell', { name: 'woensdag, december 16, 2026' }).click();
  await page.getByRole('button', { name: 'Vraag versturen' }).click();

  // then
  await expect(page.getByText('Informatie gevraagd', { exact: true })).toBeVisible();
  await expect(page.getByText('Waar zijn de statuten van de vzw?')).toBeVisible();
  await expect(page.getByText('16 december 2026', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Vraag versturen' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Antwoord versturen' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Beoordeling registreren' })).toBeHidden();
});

test('an assessor can assess without an answer once the date has passed', async ({ page }) => {
  // when
  await openAsAssessor(
    page,
    aSubmittedApplicationOfSomeoneElse({
      status: 'INFORMATION_REQUESTED',
      informationRequest: {
        question: 'Waar zijn de statuten van de vzw?',
        requestedAt: '2026-11-25T09:00:00Z',
        replyBy: '2026-12-09T23:00:00Z',
      },
    }),
  );

  // then
  await expect(page.getByText('Er is geen antwoord ontvangen.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Beoordeling registreren' })).toBeVisible();
});

test('an assessor reads why they cannot assess their own application', async ({ page }) => {
  // when
  await openAsAssessor(page, aSubmittedApplication());

  // then
  await expect(page.getByText('die u zelf hebt ingediend', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Informatie vragen' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Beoordeling registreren' })).toBeHidden();
});

test('a rejected applicant reads why and how to appeal', async ({ page }) => {
  // given
  const application = aSubmittedApplication({ status: 'REJECTED' });
  const decision: Decision = {
    outcome: 'REJECTED',
    rejectionGround: 'INSUFFICIENT_QUALITY',
    motivation: 'De begroting is niet onderbouwd.',
    decidedAt: '2026-11-24T16:00:00Z',
  };
  await mockApi(page, {
    ...referenceData(),
    [`GET /api/v1/applications/${application.id}`]: json(application),
    [`GET /api/v1/applications/${application.id}/decision`]: json(decision),
  });

  // when
  await page.goto(`/applications/${application.id}`);

  // then
  await expect(page.getByText('De begroting is niet onderbouwd.')).toBeVisible();
  const appeal = page.getByRole('region', { name: 'Niet akkoord met de beslissing?' });
  await expect(appeal).toContainText('binnen 60 dagen');
  await expect(appeal.getByRole('link', { name: 'Hoe u een beroep instelt' })).toBeVisible();
});

test('a decision maker approves with a motivation and the list shows it approved', async ({
  page,
}) => {
  // given
  const application = aSubmittedApplicationOfSomeoneElse({ status: 'ASSESSED' });
  await openAsDecisionMaker(page, application, anApprovalAssessment());

  // when
  await page.getByRole('group', { name: 'Uw beslissing' }).getByLabel('Goedkeuren').check();
  await expect(page.getByLabel('Toegekend bedrag')).toHaveValue(/7\.500,00/);
  await recordDecision(page, 'Het project versterkt de buurt.');
  await expect(page.getByText('Het project versterkt de buurt.')).toBeVisible();
  await page.getByRole('link', { name: 'Aanvragen', exact: true }).click();
  await page.getByRole('combobox', { name: 'Status' }).click();
  await page.getByRole('option', { name: 'Alle statussen' }).click();

  // then
  await expect(page.getByRole('row', { name: application.reference })).toContainText('Goedgekeurd');
});

test('a decision maker can only reject an application that is not eligible', async ({ page }) => {
  // given
  await openAsDecisionMaker(page, aSubmittedApplicationOfSomeoneElse({ status: 'ASSESSED' }), {
    ...anApprovalAssessment(),
    eligible: false,
    recommendation: 'REJECT',
    proposedAmount: undefined,
  });
  await expect(page.getByText('ze kan alleen afgewezen worden', { exact: false })).toBeVisible();
  await expect(page.getByLabel('Goedkeuren')).toBeHidden();

  // when
  await recordDecision(page, 'Het project valt buiten de oproep.');

  // then
  await expect(page.getByText('Afgewezen', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('De aanvraag komt niet in aanmerking')).toBeVisible();
  await expect(page.getByText('Het project valt buiten de oproep.')).toBeVisible();
});
