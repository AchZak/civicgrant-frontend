# CivicGrant frontend

[![CI](https://github.com/AchZak/civicgrant-frontend/actions/workflows/ci.yaml/badge.svg?branch=develop)](https://github.com/AchZak/civicgrant-frontend/actions/workflows/ci.yaml?query=branch%3Adevelop)
[![Quality gate](https://sonarcloud.io/api/project_badges/measure?project=AchZak_civicgrant-frontend&metric=alert_status)](https://sonarcloud.io/summary/overall?id=AchZak_civicgrant-frontend)

The Angular app of CivicGrant, a grant application portal for a (fictional) Belgian public administration. Non-profits apply to a funding call, a civil servant assesses each application, and a separate decision maker approves or rejects it with a written motivation. The domain, the rules and the decisions behind them are described in the [backend's README](https://github.com/AchZak/civicgrant-backend).

The app is in Dutch, French and English, and it's a thin presentation layer: the backend enforces every business rule and access rule, and the app shows what the API answers.

## Screens

One application from start to finish, in English: the applicant reads the funding call and submits an application, an assessor asks for a missing document, the applicant answers and adds it, the assessor assesses the application, a decision maker approves it, and the applicant reads the decision. The history on the right picks up each step, including the three e-mails the backend sends. The captions at the bottom were added for the recording and aren't part of the app.

![A walkthrough in English: an applicant reads a funding call and submits a draft, an assessor asks a question with a date to answer by, the applicant answers it and attaches a PDF, the assessor checks the call's conditions and records an assessment, a decision maker approves it, and the applicant sees the decision and a history ending with the decision e-mail](docs/walkthrough.gif)

A funding call as an applicant sees it, in Dutch, with what it's for, who can apply and what's left of its budget:

![An open funding call with its dates, its purpose, its conditions, a budget meter and the three steps to apply, in Dutch](docs/screenshots/funding-call.png)

A programme manager's funding calls, in Dutch, open, not open yet and closed, each with a meter of how much of its budget has already been granted:

![The funding calls in one table with a filter on status, each call with its status, its deadline, its maximum per application and a meter with the remaining budget, in Dutch](docs/screenshots/funding-calls.png)

All submitted applications as staff see them, in Dutch, the last changed first. An assessor starts on the ones to assess, the longest waiting first:

![The first ten of eighteen applications with their organisation, amount and date, each status in its own colour: submitted, information requested with the last day to answer, assessed, approved and rejected, in Dutch](docs/screenshots/staff-applications.png)

A decision maker about to approve a French application, under the assessor's assessment, with the application's history next to it:

![A French application with its assessment and the conditions it meets, the decision form filled in with the proposed amount and a motivation, and its history up to the assessment](docs/screenshots/decision.png)

An approved application on an applicant's phone, in Dutch: the status and the four stages first, and further down the history from creation to the e-mail about the decision:

<img src="docs/screenshots/application-approved-phone.png" width="600" alt="Two phone screens in Dutch: the top of an approved application with its status, its four stages and its amounts, and its history of six steps ending with the decision e-mail">

A programme manager launching a funding call, in English, with the backend's refusal of a reference that's already taken shown on the field it belongs to:

![The form to launch a funding call, filled in with a purpose and two conditions in Dutch and French, with an error under the reference saying another call already has it, in English](docs/screenshots/launch-a-funding-call.png)

The screenshots and the walkthrough come from the app running against a mocked API, the same way the journeys run.

## Status

- [x] Scaffold: the shell, PrimeNG and Tailwind, types generated from the API contract, CI
- [x] Three languages, switched at runtime
- [x] Sign-in with Microsoft Entra ID
- [x] Navigation and start page per role
- [x] Applicant flow: funding calls, organisations, drafts, documents and submission
- [x] Assessment and decision
- [x] Asking an applicant for missing information, and replying to it
- [x] Opening a funding call, and correcting it until it opens
- [x] Deployment to Azure Static Web Apps: test, and production after an approval

## How it's built

Angular 22 with standalone components, signals and no zone.js. PrimeNG provides the widgets, with the colours and shapes set in one theme preset. Everything around them is Tailwind in the templates, with the colours taken from that same preset, and the only stylesheet holds imports and the font's name. Panels, status tags, page headers and empty states are small components, so a page reads as its content rather than as a list of classes. The font and the icons are served with the app, never from a CDN.

The API contract in the backend repository is the single source of truth. `npm run api:types` generates the TypeScript types from a tagged version of it, read from GitHub, so the app never declares an API shape by hand and always says which contract it was built against. The generated file is committed, CI fails when it doesn't match that tag, and Renovate opens a pull request when the backend tags a new contract. `npm run api:types:local` reads the backend checked out next to this repository instead, for a change that touches both. Pages read through `httpResource`, and each feature has one file that knows its URLs. Writes go through a small service per feature and return promises, so components never subscribe to anything.

The API answers with codes, never with text. Statuses, legal forms, rejection grounds and problem types are translated in the app, one list per kind, and an unknown code falls back to a generic message, so a new code in the backend never breaks a page. When the backend refuses a form, the problem's input issues and field-specific codes appear next to the field concerned, and everything else above the form. A change made by someone else at the same time gives a 409, and the page offers to reload.

Forms use Angular's Signal Forms with PrimeNG's inputs. The only rules checked in the browser are the ones the contract states (required fields, maximum lengths, the funding call's maximum amount, an amount only when approving), so the user sees them early; the backend still decides.

Staff work from the same application page as applicants. An assessor gets the assessment form while an application is submitted: met or not met for each of the call's conditions, then a recommendation. The backend works out from those answers whether the application is eligible. If something's missing, the assessor can ask the applicant one question first, with a last day to answer that's 7 to 30 days away. The application then waits, and the assessment form comes back once there's an answer or that day has passed. The applicant answers on the same page, above their application: the PDFs they add are kept apart from the ones they submitted, which stay locked. A decision maker sees them one by one and gets the decision form once the application is assessed, with the assessor's proposed amount filled in and a confirmation first, since a decision is final. The page can't know who assessed an application, so a decision maker who did sees the form and the backend's refusal above it. Staff start on the work that waits for them, the longest waiting first: an assessor on the applications to assess, a decision maker on the assessed ones. They can filter the list by status and by funding call, open or closed, and the filters stay in the address bar. The order is a default, not a lock: staff can still open a later application first. A funding call's page links staff to its applications. Everyone who may see an application also sees its history: created, submitted, a question and its answer, assessed, approved or rejected, and the e-mails to the applicant, from the backend's audit trail and the messages it handed to the e-mail queue. The history shows steps and times only, so an applicant learns that their application was assessed but never what the assessor recommended.

An applicant whose application is rejected also reads how to appeal, under the reasons: at the Council of State, within 60 days, by registered letter or online. Belgian law requires a decision to say so, and without it the 60 days don't start.

A programme manager opens funding calls: a reference, a title, a purpose and up to ten conditions in Dutch and French, the first and last day for applications, the budget and the maximum per application. The same form corrects a call until its first day; after that the backend refuses, since people apply on its terms. The API wants moments in UTC, so the app turns the chosen days into midnight in Brussels, at the start of the first day and at the end of the last, whatever time zone the browser is in. Summer time makes that easy to get wrong, so it has a unit test of its own. Programme managers and staff see every call, open, opening later and closed; applicants only see the open ones. Once nothing is left of an open call's budget, it says so instead of the time left, nobody can start an application any more, and a draft that was never submitted can still be read but not changed. Programme managers and staff get one table, to compare deadlines and budgets, and applicants get cards, to choose a call; both have a meter of what's already been granted. That table and the list of applications work the same way: the API filters, sorts and sends one page at a time, so the browser never holds the whole list. The filters and the page are in the URL, so a reload, a shared link and the back button keep them. While the next page loads, the rows on screen stay and only fade when it takes long enough to notice. The amounts come from the API as they are, so the browser never subtracts money.

The texts come from Transloco, in one JSON file per language with English as the reference. The switch in the header changes the language without a reload and remembers it; a first visit gets the browser's language if it's one of the three, else Dutch. Templates and code only hold keys, grouped by feature and then by screen, so the same field label is one key wherever it shows up. Each file is imported rather than fetched, so the build gives it a hashed name and a browser never keeps an old version after a deploy. Money, dates and PrimeNG's own texts follow the language too. A funding call's texts only exist in Dutch and French, so the English pages show the Dutch ones, marked as Dutch for screen readers.

Nothing in the build fails on a missing translation, so two checks stand in: a unit test that the three files have the same keys, and the journeys fail when a screen they visit asks for a key that doesn't exist.

Sign-in uses Microsoft Entra ID with MSAL, before Angular starts: the app either runs with a signed-in user or redirects to sign in. An interceptor adds the access token to API calls only. The user's roles come from the API's `/me`, read once at startup: each role gets its own start page and navigation, and a page outside the user's roles says so. That's a courtesy, not security: the API checks the role on every call.

One build runs in every environment. The values that differ, the Entra registration, the API's address and PrimeNG's licence key, come from `/config.json`, which the app loads before it starts and the deployment writes.

The app is hosted on Azure Static Web Apps, on the free plan, with one site for test and one for production. A push to `develop` deploys the build that passed the checks to the test site: the workflow writes `config.json` from the environment's GitHub variables, signs in to Azure with GitHub's OIDC token and reads the site's deployment token while it runs, so no credential is stored anywhere. Merging `develop` into `main` releases to production, after a manual approval on the GitHub environment. The release isn't a new build: it takes the files that passed the checks and ran on test, kept for 90 days, and refuses a commit that test never ran. Only `config.json` and the API's address in the security policy differ. Both sites, and the identities allowed to deploy to them and nothing else, are defined in the backend repository's Bicep. Static Web Apps aren't offered in Belgium or France Central, and West Europe refused the subscription, so the sites' metadata lives in East US 2; the files are served from Microsoft's edge, and the API and every piece of data stay in France Central. Each environment's API is on its own host and accepts its site's origin through CORS.

The site sends a Content Security Policy: scripts only come from the site itself, and the page may only talk to the site, Microsoft's sign-in and the API, whose address the deployment writes into the policy. Styles may be inline, because PrimeNG writes its theme into the page at runtime and a static host can't give each response its own nonce. The build doesn't inline critical CSS, which would otherwise add an inline script to `index.html`.

### Tests

The backend tests every business rule and access rule, so the frontend keeps its tests few. Unit tests cover what the compiler can't check: reading an error from the API, parsing enterprise numbers, turning a chosen day into Brussels time and counting the days left until a deadline, and keeping the translation files in line. Playwright covers the journeys a user takes, in Dutch, with the API mocked and a fake signed-in user swapped in by a build configuration, so the production code has no test switch.

### Where to look first

- [problem.ts](src/app/api/problem.ts) and [server-errors.ts](src/app/shared/server-errors.ts): how an error from the API becomes a translated message on the right field.
- [application-detail.ts](src/app/applications/application-detail/application-detail.ts): a page built from resources, with a draft form that reloads after a save and recovers from a concurrent change.
- [start-session.ts](src/app/auth/start-session.ts) and [start-session.e2e.ts](src/app/auth/start-session.e2e.ts): the sign-in, and the fake user the journeys run with.
- [error-handling.spec.ts](e2e/error-handling.spec.ts): a refused form and a concurrent change, tested the way a user sees them.
- [decision.ts](src/app/applications/decision.ts) and [application-decision.ts](src/app/applications/application-decision/application-decision.ts): a form whose rules depend on the chosen outcome, and a final step confirmed before it's sent.
- [brussels-day.ts](src/app/funding-calls/brussels-day.ts): a day picked in the browser turned into midnight in Brussels, summer time included.
- [ci.yaml](.github/workflows/ci.yaml) and [release.yaml](.github/workflows/release.yaml): the checks, a deployment that stores no credential, and a release that promotes the build test ran instead of building again.
- [current-language.ts](src/app/language/current-language.ts) and [en.json](src/i18n/en.json): how the language switches at runtime, and how the texts are organised.

## Running it locally

Requirements: Node 26, the version in `.node-version`, and the [backend](https://github.com/AchZak/civicgrant-backend) running on port 8080. The dev server forwards `/api` to it, so there's no CORS to set up.

```bash
npm ci
cp public/config.example.json public/config.json
npm start
```

Fill in `public/config.json` with the Entra values of a SPA registration first; the app signs in before it shows anything. Leave `apiBaseUrl` empty: the dev server forwards `/api` itself. `npm run start:e2e` runs the same app with a fake signed-in user instead, which is what the journeys use.

The app runs on http://localhost:4200.

| What                                         | Command                   |
| -------------------------------------------- | ------------------------- |
| Lint                                         | `npm run lint`            |
| Check formatting                             | `npm run format:check`    |
| Unit tests                                   | `npm test`                |
| Playwright journeys                          | `npm run e2e`             |
| Build                                        | `npm run build`           |
| Regenerate the API types from the pinned tag | `npm run api:types`       |
| Regenerate them from the backend next door   | `npm run api:types:local` |
