# SDET Assessment Tasks

Work through the tasks below in order — each one builds on the last. Commit as you go; you don't need to finish everything to submit (see [README.md](README.md) for submission instructions and the time budget). If you get stuck on one task, leave a short note in your PR/notes about what you tried and move on — partial progress with clear reasoning is valued over a rushed finish.

All tasks are against the bundled "CareHealth Patient Portal" app (`app/`) unless stated otherwise. See the README for how to run the app and the test suite, and for test credentials.

## Task 1 — Sanity check

Run the app, then run the existing test suite. Confirm:
- `tests/examples/login.spec.ts` passes.
- `tests/broken/search.spec.ts` fails.

You don't need to fix anything yet — just confirm your environment is set up correctly (this is Task 6).

## Task 2 — Login flow

Add tests covering:
- A valid login redirects to the patient list.
- An invalid password shows the "Invalid username or password" error message and keeps the user on the login page.
- Submitting the form with an empty username and password shows appropriate feedback (client-side or server-side — your call, but say which in a comment).

## Task 3 — Patient list & search

Add tests covering:
- The patient list loads and renders all seeded patients (handle the loading state — the list is fetched asynchronously).
- Searching by a partial name filters the table to matching rows only.
- Searching for a name with no matches shows the "No patients found" state.

## Task 4 — Add a patient

Add a test that:
- Fills out and submits the "Add Patient" form.
- Asserts the new patient appears in the table.
- Asserts the "Patient added successfully" confirmation is shown.
- Reloads the page and asserts the patient is still there (i.e. it was actually persisted, not just rendered optimistically).

Also add a test for the validation case: submitting the form without a name shows the server's error message.

## Task 5 — Delete with confirmation

Deleting a patient triggers a native browser confirmation dialog. Add tests covering:
- Canceling the dialog leaves the patient in the list.
- Confirming the dialog removes the patient from the list.

(Look up `page.on('dialog', ...)` if you haven't handled native dialogs in Playwright before.)

## Task 6 — Fix the broken test

`tests/broken/search.spec.ts` fails. Find the root cause and fix it — **in the test**, not the app. Add a one-line comment explaining what was actually wrong (not just what you changed).

## Task 7 — Refactor to Page Object Model

Introduce a light page object layer (e.g. `tests/pages/LoginPage.ts`, `tests/pages/PatientsPage.ts`) and refactor at least two of your existing tests to use it. We're looking for a sensible boundary between "what a page can do" and "what a test asserts" — not a specific framework or file structure.

## Task 8 — API + UI hybrid test

Using Playwright's `request` fixture, create a patient directly via `POST /api/patients` (bypassing the UI form), then verify it appears correctly in the UI patient list. This is a common pattern for seeding test data quickly instead of driving the UI for setup.

## Task 9 — Complete the CI workflow

`.github/workflows/playwright.yml` has the job skeleton with `TODO` comments. Fill it in so that on every push and PR, the workflow installs dependencies, installs Playwright's browsers, runs the test suite, and uploads the HTML report as a build artifact (even when tests fail). You don't need access to a real GitHub repo to complete this — we'll review the YAML directly, but feel free to push to your own fork and show us a real run if you'd like.

## Stretch goal (optional)

Pick one:
- Add a test for the patient detail page's status update (`PATCH /api/patients/:id`).
- Add a `data-testid` convention to the app's HTML and migrate your locators to use it — briefly note why you would or wouldn't do this on a real project.
- Identify one thing about this app or test setup you'd flag in a real code review, and write it up in a couple of sentences.

## Bonus: Algorithm exercises (optional)

This is separate from the app and the core time budget above — only attempt it if
you finish Tasks 1–9 with time to spare. It's four small, independent pure-logic
exercises in plain JavaScript (no TypeScript, no browser, no app) that mirror
utility functions that come up a lot in real test automation: comparing data,
deduping/grouping records, parsing fixture data, and retry/polling logic.

The stubs live in `algorithms/` (see `algorithms/README.md`) and run on a separate
test runner, Vitest — not Playwright:

```bash
npm run test:algo
```

Implement any subset of `algorithms/diff.js`, `algorithms/collections.js`,
`algorithms/parse.js`, and `algorithms/retry.js`. Each has a pre-written test file
(don't edit those) that passes once your implementation is correct.
