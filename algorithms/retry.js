// TODO(QA): implement retry. See algorithms/README.md for the exercise description.
//
// retry(fn, options) calls `fn()`. If it rejects, wait `options.delayMs` and try
// again, up to `options.attempts` total attempts. If every attempt fails, throw the
// error from the *last* attempt. If any attempt succeeds, resolve with its value
// immediately (don't wait out remaining attempts). This is the same shape of logic
// that underlies Playwright's own auto-waiting/polling.
//
// options: { attempts: number, delayMs: number }

export function retry(fn, options) {
  throw new Error('Not implemented');
}
