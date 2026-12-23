import {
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

test('a programme manager lands on every funding call by status', async ({ page }) => {
  // given
  await mockApi(page, {
    ...signedInAs('PROGRAMME_MANAGER'),
    'GET /api/v1/fundingCalls': (route) => {
      const status = new URL(route.request().url()).searchParams.get('status');
      return route.fulfill({ json: { items: status === 'OPEN' ? [fundingCall] : [] } });
    },
  });

  // when
  await page.goto('/');

  // then
  await expect(page.getByRole('heading', { name: 'Projectoproepen', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Projectoproep lanceren' })).toBeVisible();
  const open = page.getByRole('region', { name: 'Open voor aanvragen' });
  await expect(open.getByRole('link', { name: 'Buurtprojecten 2026' })).toBeVisible();
  await expect(
    page
      .getByRole('region', { name: 'Nog niet open' })
      .getByText('Er staat geen projectoproep gepland.'),
  ).toBeVisible();
  await expect(
    page
      .getByRole('region', { name: 'Afgesloten' })
      .getByText('Er is nog geen projectoproep afgesloten.'),
  ).toBeVisible();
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
