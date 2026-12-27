# CivicGrant frontend

[![CI](https://github.com/AchZak/civicgrant-frontend/actions/workflows/ci.yaml/badge.svg?branch=develop)](https://github.com/AchZak/civicgrant-frontend/actions/workflows/ci.yaml?query=branch%3Adevelop)
[![Quality gate](https://sonarcloud.io/api/project_badges/measure?project=AchZak_civicgrant-frontend&metric=alert_status)](https://sonarcloud.io/summary/overall?id=AchZak_civicgrant-frontend)

The Angular app of CivicGrant, a grant application portal for a (fictional) Belgian public administration. Non-profits apply to a funding call, a civil servant assesses each application, and a separate decision maker approves or rejects it with a written motivation. The domain, the rules and the decisions behind them are described in the [backend's README](https://github.com/AchZak/civicgrant-backend).

**[Try the demo](https://brave-flower-0010efc0f.6.azurestaticapps.net)**, no account needed. It's the same app on made-up data, and it runs in your browser only.

The app is in Dutch, French and English, and it's a thin presentation layer: the backend enforces every business rule and access rule, and the app shows what the API answers.

## Screens

One application from start to finish, in English. An applicant reads a funding call and submits an application, an assessor asks for a missing document and assesses the application once it's there, and a decision maker approves it. The captions at the bottom were added for the recording and aren't part of the app.

![A walkthrough in English: an applicant looks at the open funding calls, reads one and submits a draft, an assessor asks a question with a date to answer by, the applicant answers it and attaches a PDF, the assessor checks the call's conditions and records an assessment, a decision maker approves it, and the applicant sees a history of nine steps ending with the decision e-mail](docs/walkthrough.gif)

|                                                                   A funding call, as an applicant sees it (Dutch)                                                                    |                                                                                                 All submitted applications, for staff (Dutch)                                                                                                 |
| :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|         ![An open funding call with its dates, its maximum amount, its purpose, who can apply, how to apply and a budget meter, in Dutch](docs/screenshots/funding-call.png)         | ![Ten applications with their organisation, amount and date, each status in its own colour: submitted, information requested with the last day to answer, assessed, rejected and approved, in Dutch](docs/screenshots/staff-applications.png) |
|                                                                    **A decision maker about to approve (French)**                                                                    |                                                                                      **A new funding call, its reference refused by the API (English)**                                                                                       |
|     ![The decision form with an approval, the granted amount above what's left in the call's budget, and the reasons for the decision, in French](docs/screenshots/decision.png)     |               ![The form to launch a funding call with its texts in Dutch and French side by side, and an error under the reference saying another call already has it, in English](docs/screenshots/launch-a-funding-call.png)               |
|                                                               **Every funding call, for a programme manager (Dutch)**                                                                |                                                                                    **An applicant's list and an approved application, on a phone (Dutch)**                                                                                    |
| ![Five funding calls in a table, each with its status, its deadline, its maximum per application and a meter of what has been granted, in Dutch](docs/screenshots/funding-calls.png) |                     ![Two phone screens: a list with a draft and an approved application, and that approved application with its four stages and its amounts, in Dutch](docs/screenshots/application-approved-phone.png)                      |

The pictures come from the app running against a mocked API, filled with the backend's demo data.

## What each role does

- **Applicant:** picks an open funding call, looks up or registers the organisation, saves a draft, attaches PDFs and submits. Afterwards they follow the application, answer a question if there is one, and read the decision with its reasons. After a rejection they also read how to appeal, because Belgian law requires a decision to say so.
- **Assessor:** starts on the applications that have waited longest. Says for each of the call's conditions whether it's met, and recommends an outcome. If something is missing, they can ask the applicant one question first, with a last day to answer.
- **Decision maker:** starts on the assessed applications and approves or rejects them, with a written motivation. A decision is final, so it's confirmed first, and the API refuses one from whoever assessed the application.
- **Programme manager:** launches funding calls in Dutch and French, and can correct one until its first day.

Everyone who may see an application also sees its history, including the e-mails the backend sent. It shows steps and times only: an applicant learns that their application was assessed, never what the assessor recommended.

## The demo version

[The demo](https://brave-flower-0010efc0f.6.azurestaticapps.net) is the whole app without a backend and without an account. A bar at the top switches between the four roles, so one person can submit an application, assess it, approve it and read the decision. The data is the backend's demo data. Changes stay in the browser tab until it closes or until "Start again".

It's the same app: only the entry point differs ([main.demo.ts](src/main.demo.ts)). A stand-in for Angular's HTTP backend ([demo-backend.ts](src/app/demo/demo-backend.ts)) answers the calls the API would get, typed by the same contract, so a new contract that changes an answer breaks the demo's build instead of the demo. It knows the refusals a visitor can run into, not every rule: those live in the backend. None of it is in the normal build, and the demo contains no sign-in.

It runs on a Static Web App of its own, defined in the backend repository's `infra/demo.bicep`. [deploy-demo.yaml](.github/workflows/deploy-demo.yaml) puts the build CI kept online. I start it by hand, so the demo can be behind `develop`.

On your own machine, `npm run start:demo` needs nothing but Node. Skip `public/config.json`: PrimeNG then shows a banner about its missing licence key.

## Where to look first

- [server-errors.ts](src/app/shared/server-errors.ts) and [problem.ts](src/app/api/problem.ts): how an error from the API becomes a translated message on the right field.
- [application-detail.ts](src/app/applications/application-detail/application-detail.ts): a page built from resources, with a draft that recovers from a change someone else made.
- [decision-form.ts](src/app/applications/decision-form/decision-form.ts) and [decision.ts](src/app/applications/decision.ts): a form whose rules depend on the chosen outcome.
- [brussels-day.ts](src/app/funding-calls/brussels-day.ts): a day picked in the browser turned into midnight in Brussels, summer time included.
- [start-session.ts](src/app/auth/start-session.ts): the sign-in with Entra ID, before Angular starts.
- [assessment-and-decision.spec.ts](e2e/assessment-and-decision.spec.ts): a journey through the two staff roles, tested the way a user sees it.
- [ci.yaml](.github/workflows/ci.yaml) and [release.yaml](.github/workflows/release.yaml): the checks, a deployment that stores no credential, and a release that promotes what test already ran.

## How it's built

Angular 22 with standalone components, signals and no zone.js. PrimeNG provides the widgets, Tailwind the layout, and both take their colours from one theme preset.

### The contract comes first

The OpenAPI contract in the backend repository is the single source of truth. `npm run api:types` generates the TypeScript types from a tagged version of it, so the app never declares an API shape by hand and always says which contract it was built against. CI fails when the generated file doesn't match that tag, and Renovate opens a pull request when the backend tags a new contract.

Pages read through `httpResource`. Writes go through one small service per feature and return promises, so components never subscribe to anything.

### The backend decides

The browser only checks what the contract states: required fields, maximum lengths, a call's maximum amount. A new call's dates are the one place where the form is stricter than the API: it can't start in the past, and its deadline comes after its first day. Everything else is the backend's answer, shown where it belongs:

- The API answers with codes, never with text. The app translates them, and an unknown code gets a generic message, so a new one in the backend never breaks a page.
- When a form is refused, each error appears next to its field and the first one gets the focus. The rest goes above the form.
- When someone else changed the same application, the API answers 409 and the page offers to reload.
- Amounts are shown as they come from the API. The browser never calculates with money.

### Lists

The API filters, sorts and sends one page at a time. The filters and the page are in the URL, so a reload, a shared link and the back button keep them. While the next page loads, the rows on screen stay.

### Languages

The app switches between Dutch, French and English without a reload. The texts are in one JSON file per language, with English as the reference, and money and dates follow the language too. A funding call only exists in Dutch and French, so the English pages show its Dutch text and mark it as Dutch for screen readers.

### Sign-in and roles

MSAL signs the user in with Microsoft Entra ID before Angular starts. The roles come from the API's `/me`, and each role gets its own start page and navigation. That's a courtesy, not security: the API checks the role on every call.

### Hosting and releases

One build runs in every environment. What differs (the Entra registration, the API's address and PrimeNG's licence key) comes from `/config.json`, which the deployment writes.

A push to `develop` deploys the build that passed the checks to a test site on Azure Static Web Apps. GitHub signs in to Azure with OIDC, so no credential is stored for it. Merging `develop` into `main` releases to production after a manual approval. That isn't a new build: it takes the files that ran on test, and refuses a commit test never ran. A failed SonarQube Cloud quality gate blocks the merge, and an open high or critical CodeQL alert blocks the release. The sites and the identities that deploy to them are defined in the backend repository's Bicep.

The site sends a Content Security Policy: scripts only come from the site itself, and the page only talks to the site, Microsoft's sign-in and the API. Styles may be inline, because PrimeNG writes its theme into the page and a static host can't give each response its own nonce.

Static Web Apps aren't offered in Belgium or France Central, and West Europe refused the subscription. So the sites are in East US 2. The region only decides where managed Functions run, and the sites have none: their files are served worldwide, while the API and its data are in France Central.

### Tests

The backend tests every business rule and access rule, so the frontend keeps its tests few. Unit tests cover what the compiler can't check: reading an error from the API, enterprise numbers, days in Brussels time, and the three translation files having the same keys. Playwright covers the journeys a user takes, in Dutch, with the API mocked. A build configuration swaps in a fake signed-in user, so the production code has no test switch.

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
| Run the demo version                         | `npm run start:demo`      |
| Build the demo version                       | `npm run build:demo`      |
| Regenerate the API types from the pinned tag | `npm run api:types`       |
| Regenerate them from the backend next door   | `npm run api:types:local` |

## Licence

[MIT](LICENSE). PrimeNG keeps its own licence: you need a key of your own to run the app without its banner. The Community licence is free for individuals.
