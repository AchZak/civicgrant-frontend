import {
  aFundingCallPageOf,
  aPageOf,
  expect,
  fundingCall,
  json,
  mockApi,
  referenceData,
  signedInAs,
  test,
} from './fixtures';

test('an applicant lands on their own applications', async ({ page }) => {
  // given
  await mockApi(page, {
    ...signedInAs('APPLICANT'),
    'GET /api/v1/applications': json(aPageOf()),
  });

  // when
  await page.goto('/');

  // then
  await expect(page.getByRole('heading', { name: 'Mijn aanvragen' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Nieuwe aanvraag' })).toBeVisible();
});

test('an assessor lands on the applications to assess', async ({ page }) => {
  // given
  await mockApi(page, {
    ...signedInAs('ASSESSOR'),
    'GET /api/v1/applications': json(aPageOf()),
  });

  // when
  await page.goto('/');

  // then
  await expect(page.getByRole('heading', { name: 'Aanvragen', exact: true })).toBeVisible();
  await expect(page.getByRole('combobox', { name: 'Status' })).toContainText('Te beoordelen');
  await expect(
    page.getByText('Er zijn geen aanvragen die aan deze filters voldoen.'),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Nieuwe aanvraag' })).toBeHidden();
});

test('a programme manager lands on every funding call and filters them by status', async ({
  page,
}) => {
  // given
  const closedCall = {
    ...fundingCall,
    id: '8a1f0c2e-1d3b-4c5a-9e7f-0a1b2c3d4e60',
    title: { nl: 'Groene daken 2025', fr: 'Toitures vertes 2025' },
    opensAt: '2025-01-31T23:00:00Z',
    closesAt: '2025-06-30T22:00:00Z',
  };
  await mockApi(page, {
    ...signedInAs('PROGRAMME_MANAGER'),
    'GET /api/v1/fundingCalls': (route) => {
      const onlyClosed = new URL(route.request().url()).searchParams.get('status') === 'CLOSED';
      const calls = onlyClosed ? [closedCall] : [fundingCall, closedCall];
      return route.fulfill({ json: aFundingCallPageOf(...calls) });
    },
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Projectoproepen', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Projectoproep lanceren' })).toBeVisible();
  await expect(page.getByRole('row')).toContainText([
    'Resterend budget',
    /Buurtprojecten 2026.*Open voor aanvragen/,
    /Groene daken 2025.*Afgesloten/,
  ]);

  // when
  await page.getByRole('combobox', { name: 'Status' }).click();
  await page.getByRole('option', { name: 'Afgesloten' }).click();

  // then
  await expect(page).toHaveURL(/\/funding-calls\?status=CLOSED$/);
  await expect(page.getByRole('row')).toContainText(['Resterend budget', 'Groene daken 2025']);
});

test('an assessor who opens a page for applicants is refused', async ({ page }) => {
  // given
  await mockApi(page, { ...signedInAs('ASSESSOR'), ...referenceData() });

  // when
  await page.goto(`/applications/new?fundingCallId=${fundingCall.id}`);

  // then
  await expect(page.getByRole('heading', { name: 'Geen toegang' })).toBeVisible();
  await expect(page).toHaveURL(/\/applications\/new/);
});
