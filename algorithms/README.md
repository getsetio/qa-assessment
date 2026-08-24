# Algorithm exercises (optional)

This folder is separate from `tests/` and isn't graded by Playwright — it's a small,
optional set of pure-logic coding exercises in plain JavaScript (no TypeScript, no
browser, no app — just functions and unit tests). See the "Bonus: Algorithm
exercises" section in `TASKS.md` for context.

## Layout

Each exercise is a pair of files:

- `<name>.js` — the stub. Implement the exported function(s); the body currently
  throws `Not implemented`.
- `<name>.test.js` — pre-written tests. **Don't edit these.** Your implementation is
  correct once `npm run test:algo` passes for that file.

| File | What to implement |
| --- | --- |
| `diff.js` | `diffObjects` — deep-compare two values and report the differences |
| `collections.js` | `dedupeBy`, `groupBy`, `differenceBy` — dedupe/group/set-diff arrays by a key |
| `parse.js` | `parseCsv` — parse a comma-separated text block into records |
| `retry.js` | `retry` — retry a failing async function with a delay between attempts |

## Running

```bash
npm run test:algo         # run once
npm run test:algo:watch   # re-run on save
```

You can do any subset of the four — they're independent of each other and of the
main Playwright tasks.
