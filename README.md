# CareHealth SDET Assessment

Welcome! This repository contains a small sample web app (a patient portal) and a Playwright test suite for you to extend. It's designed to test real-world Playwright/E2E skills: locators and waiting strategies, form and dialog handling, debugging a broken test, structuring tests with the Page Object Model, mixing API calls with UI tests, and CI setup. There's also an optional bonus section of pure-logic algorithm exercises if you finish early.

Your task list is in [TASKS.md](TASKS.md) — read that next.

## Prerequisites

- Node.js 18 or later
- npm

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Running things

The Playwright config is set up to start the app automatically before tests run, so in most cases you can just do:

```bash
npm test
```

Other useful commands:

```bash
npm run start        # run the app on its own, at http://localhost:4310
npm run test:ui       # open Playwright's UI mode
npm run test:headed   # run tests in a visible browser
npm run report        # open the HTML report from the last run
npm run test:algo     # run the optional algorithm exercises (see below)
```

## Test credentials

The app has one hardcoded user:

- **Username:** `sdet@carehealth.com`
- **Password:** `CareHealth123!`

## Project structure

```
app/                     the sample app under test (Express server + static frontend)
tests/examples/          a working reference test — read-only
tests/broken/            a failing test you'll fix in Task 6
tests/                   add your own specs and page objects here
algorithms/              optional bonus algorithm exercises (see TASKS.md)
.github/workflows/       CI workflow stub you'll complete in Task 9
TASKS.md                 your task list
```

## Submission

<!-- TODO: fill in before sending to a candidate — e.g. "push to a private fork and open a PR against `main`",
     or "zip your working copy (excluding node_modules) and email it to ...". Also state the expected time budget. -->

## Questions

If anything about the app or the tasks is ambiguous, use your judgment and note the assumption you made in a comment or in your submission notes — that's realistic and part of what we're evaluating.
