import type { Page } from '@playwright/test';
import {
  aDocument,
  aDraft,
  aFundingCallPageOf,
  aPageOf,
  aSubmittedApplication,
  expect,
  fundingCall,
  json,
  mockApi,
  organisation,
  proposal,
  referenceData,
  test,
} from './fixtures';

async function attachPdf(page: Page): Promise<void> {
  const fileChooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Pdf toevoegen' }).click();
  await (await fileChooser).setFiles('e2e/files/begroting.pdf');
}

test('an applicant creates a draft, attaches a PDF, submits it and sees it submitted', async ({
  page,
}) => {
  // given
  let application = aDraft();
  await mockApi(page, {
    ...referenceData(),
    'GET /api/v1/applications': json(aPageOf()),
    'GET /api/v1/fundingCalls': json(aFundingCallPageOf(fundingCall)),
    'GET /api/v1/organisations': json({ items: [organisation] }),
    'POST /api/v1/applications': (route) => route.fulfill({ status: 201, json: application }),
    [`GET /api/v1/applications/${application.id}`]: (route) => route.fulfill({ json: application }),
    [`POST /api/v1/applications/${application.id}/documents`]: (route) => {
      const document = aDocument('begroting.pdf');
      application = { ...application, documents: [document] };
      return route.fulfill({ status: 201, json: document });
    },
    [`POST /api/v1/applications/${application.id}/submission`]: (route) => {
      application = { ...application, status: 'SUBMITTED', submittedAt: '2026-11-24T11:00:00Z' };
      return route.fulfill({ status: 201, json: { submittedAt: application.submittedAt } });
    },
  });
  await page.goto('/applications');

  // when
  await page.getByRole('link', { name: 'Nieuwe aanvraag' }).click();
  await page.getByRole('link', { name: 'Buurtprojecten 2026' }).click();
  await page.getByLabel('Ondernemingsnummer').fill('0123.456.749');
  await page.getByRole('button', { name: 'Opzoeken' }).click();
  await page.getByLabel('Projecttitel').fill(proposal.title);
  await page.getByLabel('Projectbeschrijving').fill(proposal.description);
  await page.getByLabel('Gevraagd bedrag').fill('8000');
  await page.getByLabel('Totale projectbegroting').fill('12000');
  await page.getByLabel('Taal van het project').click();
  await page.getByRole('option', { name: 'Nederlands' }).click();
  await page.getByRole('button', { name: 'Opslaan als concept' }).click();
  await attachPdf(page);
  await expect(page.getByRole('button', { name: 'begroting.pdf downloaden' })).toBeVisible();
  await page.getByRole('button', { name: 'Aanvraag indienen' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Indienen' }).click();

  // then
  await expect(page.getByText('Uw aanvraag is ingediend.', { exact: false })).toBeVisible();
  await expect(page.getByText('Ingediend', { exact: true })).toBeVisible();
});

test('adding a PDF keeps the text that is not saved yet', async ({ page }) => {
  // given
  let application = aDraft();
  await mockApi(page, {
    ...referenceData(),
    [`GET /api/v1/applications/${application.id}`]: (route) => route.fulfill({ json: application }),
    [`POST /api/v1/applications/${application.id}/documents`]: (route) => {
      application = { ...application, documents: [aDocument('begroting.pdf')] };
      return route.fulfill({ status: 201, json: application.documents[0] });
    },
  });
  await page.goto(`/applications/${application.id}`);
  await page.getByLabel('Projecttitel').fill('Een moestuin op het Sint-Jansplein');

  // when
  await attachPdf(page);

  // then
  await expect(page.getByRole('button', { name: 'begroting.pdf downloaden' })).toBeVisible();
  await expect(page.getByLabel('Projecttitel')).toHaveValue('Een moestuin op het Sint-Jansplein');
});

test('an applicant answers a question with a document and only removes what they added', async ({
  page,
}) => {
  // given
  const informationRequest = {
    question: 'Waar zijn de statuten van de vzw?',
    requestedAt: '2026-11-25T09:00:00Z',
    replyBy: '2099-12-09T23:00:00Z',
  };
  let application = aSubmittedApplication({
    status: 'INFORMATION_REQUESTED',
    documents: [aDocument('plan.pdf')],
    informationRequest,
  });
  await mockApi(page, {
    ...referenceData(),
    [`GET /api/v1/applications/${application.id}`]: (route) => route.fulfill({ json: application }),
    [`POST /api/v1/applications/${application.id}/documents`]: (route) => {
      const document = { ...aDocument('begroting.pdf'), uploadedAt: '2026-11-26T10:00:00Z' };
      application = { ...application, documents: [...application.documents, document] };
      return route.fulfill({ status: 201, json: document });
    },
    [`POST /api/v1/applications/${application.id}/informationRequest/reply`]: (route) => {
      const reply = { ...route.request().postDataJSON(), repliedAt: '2026-11-26T10:05:00Z' };
      application = {
        ...application,
        status: 'SUBMITTED',
        informationRequest: { ...informationRequest, reply },
      };
      return route.fulfill({ status: 201, json: reply });
    },
  });
  await page.goto(`/applications/${application.id}`);

  // when
  await page.getByLabel('Antwoord', { exact: true }).fill('De statuten zitten bij de bijlagen.');
  await attachPdf(page);
  await expect(page.getByRole('button', { name: 'begroting.pdf verwijderen' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'plan.pdf downloaden' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'plan.pdf verwijderen' })).toBeHidden();
  await page.getByRole('button', { name: 'Antwoord versturen' }).click();

  // then
  await expect(page.getByText('Ingediend', { exact: true })).toBeVisible();
  await expect(page.getByText('De statuten zitten bij de bijlagen.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Antwoord versturen' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'begroting.pdf downloaden' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'begroting.pdf verwijderen' })).toBeHidden();
});
