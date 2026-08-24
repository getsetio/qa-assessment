// TODO(QA): implement dedupeBy, groupBy, and differenceBy.
// See algorithms/README.md for the exercise description.

// dedupeBy: return `items` with duplicates removed, where two items are considered
// duplicates if `keyFn` returns the same value for both. Keep the first occurrence.
export function dedupeBy(items, keyFn) {
  throw new Error('Not implemented');
}

// groupBy: bucket `items` into an object keyed by `keyFn(item)`, preserving the
// original order within each bucket.
export function groupBy(items, keyFn) {
  throw new Error('Not implemented');
}

// differenceBy: return the items in `a` whose key (from `keyFn`) does not appear
// anywhere in `b`. e.g. "which patients are in list A but not list B."
export function differenceBy(a, b, keyFn) {
  throw new Error('Not implemented');
}
