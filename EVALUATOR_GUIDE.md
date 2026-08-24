# Evaluator Guide (internal — do not share with candidates)

This file is grading support for whoever reviews the submission. Strip it out (or keep it on a private branch/fork) before handing the repository to a candidate — see the note at the bottom.

Suggested time budget to communicate to the candidate: 3–4 hours, tasks 1–6 are the core signal, 7–9 are where mid/senior candidates differentiate themselves. Stretch goal is a bonus, not a requirement.

## Task 1 — Sanity check
Just confirms environment setup. Not much signal here beyond "did they follow instructions."

## Task 2 — Login flow
Look for: asserting on visible state (redirect / error text), not implementation details. Red flag: hardcoding waits instead of using `page.waitForURL` / Playwright's auto-waiting assertions.

## Task 3 — Patient list & search
This is the core "can they handle async UI" check. The list has a 700ms simulated server delay. Good candidates wait for content (e.g. `expect(locator).toHaveCount(...)`, or waiting for the loading indicator to disappear) rather than `waitForTimeout`. This foreshadows Task 6.

## Task 4 — Add a patient
Checks form interaction plus verifying persistence (reload + re-check), not just optimistic UI state. Bonus signal if they clean up test data they create (e.g. via the API) rather than letting it accumulate across runs — the app's patient list is in-memory and resets on server restart, so this only matters if they notice cross-test pollution within a run.

## Task 5 — Delete with confirmation
Tests handling of a native `dialog` event. This trips up candidates who haven't dealt with native dialogs before — reasonable to see them look it up; that's fine and expected.

## Task 6 — Fix the broken test (key signal)
The bug: `tests/broken/search.spec.ts` does `page.waitForTimeout(100)` after navigating to the patient list, then immediately searches. The app's list fetch takes 700ms, so the search runs against an empty `allPatients` array client-side and the assertion fails deterministically (every run, not actually flaky — "reported as flaky" is a red herring matching how these bugs get reported in the real world).

What we're looking for:
- **Strong:** identifies the race condition, fixes it with a proper wait (waiting for the loading indicator to hide, waiting for the table to have the full seeded row count before searching, or using `page.waitForResponse` on `/api/patients`), and explains *why* in their comment.
- **Adequate:** fixes it by increasing the timeout (e.g. to 1000ms). Passes, but is a code-smell — flag it in feedback even if you pass them, since it just narrows the race window instead of removing it.
- **Weak:** removes the assertion, marks the test `.skip`, or otherwise makes it "pass" without addressing the timing issue.

## Task 7 — Page Object Model
Not looking for a specific framework. Look for: pages expose actions/queries (`login(user, pass)`, `searchFor(name)`) rather than leaking raw locators into test bodies; tests still read as readable assertions on behavior, not a wrapper around implementation.

## Task 8 — API + UI hybrid
Checks whether they know Playwright's `request` fixture / `APIRequestContext` exists and can seed state without driving the UI — a meaningful efficiency and stability practice for a real suite. Watch for correct auth handling (the API requires the session cookie — candidates need to log in first, either via UI or by hitting `/api/login` directly with the request context).

## Task 9 — CI
Grade the YAML directly; a real run isn't required. Look for: correct Node setup action, `npm ci` (not `npm install`) for reproducibility, `npx playwright install --with-deps`, and `if: always()` on the artifact upload step so the report is available on failure too.

## Stretch goal
Optional; use it as a tiebreaker or to gauge communication/judgment on the "flag a code review issue" option — the app has a few intentional soft spots (in-memory-only data, no real auth token expiry, native `confirm()` instead of an accessible custom dialog) that are fair game for that answer.

## Bonus: Algorithm exercises
Optional, and does **not** change the 3–4 hour core time budget above — only candidates who finish Tasks 1–9 with time left are expected to attempt this. Run with `npm run test:algo`; grade as "how many of the four passed," not pass/fail gating, and don't penalize a candidate for skipping it entirely. It's useful as a tiebreaker or as corroborating signal when the E2E tasks alone leave you unsure about a candidate's raw coding ability (e.g. lots of copy-pasted boilerplate, or a junior candidate who leaned heavily on AI/lookup for the Playwright-specific pieces).

Each exercise has a pre-written test file (`algorithms/*.test.js`) the candidate shouldn't need to modify — if they *do* edit the test file to make it pass, that's a red flag on its own (same spirit as Task 6's "don't just delete the assertion"). It's deliberately plain JavaScript, not TypeScript — the point is to isolate raw JS/coding ability from familiarity with TS syntax and tooling.

- **`diff.js` (`diffObjects`):** **Strong** — recurses correctly into nested objects and arrays and reports precise paths (e.g. `patients[1].status`). **Adequate** — only compares one level deep (misses nested/array changes) but is otherwise correct. **Weak** — special-cases or hardcodes behavior to fit the test fixtures rather than writing a general comparison, or doesn't handle the array case at all.
- **`collections.js` (`dedupeBy` / `groupBy` / `differenceBy`):** Straightforward — look for correct handling of empty-array inputs and (`dedupeBy`) keeping the *first* occurrence, not last. Weak: reaching for `O(n²)` nested loops instead of a `Map`/object lookup isn't disqualifying at this scale, but is worth a note if you're weighing two similar candidates.
- **`parse.js` (`parseCsv`):** Look for blank-line handling and whitespace trimming (both are directly tested). Weak: assuming exactly two columns instead of using the header row generically.
- **`retry.js` (`retry`):** Key signal — **Strong** candidates stop retrying as soon as an attempt succeeds and correctly propagate the *last* error after exhausting attempts. **Weak** — off-by-one on attempt counts, swallowing the error instead of rethrowing, or not actually awaiting/delaying between attempts (the timing test will catch this).

---

**Before sending this repo to a candidate:** remove or don't commit this file (`EVALUATOR_GUIDE.md`) to whatever branch/fork/zip you share, and fill in the submission instructions in `README.md`.
