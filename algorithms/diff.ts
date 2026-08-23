// TODO(QA): implement diffObjects. See algorithms/README.md for the exercise description.
//
// diffObjects(expected, actual) deep-compares two values and returns a list of the
// differences between them. This is the kind of helper that's useful for comparing
// an expected vs. actual API response in a contract test.
//
// Rules:
// - If a key exists in `expected` but not in `actual` (or vice versa), that's a difference.
// - If both values are plain objects, recurse into them instead of comparing by reference.
// - If both values are arrays, recurse index by index (extra/missing indices count as
//   added/removed, same as object keys).
// - Otherwise, compare with `===`; if unequal, record a difference.
// - `path` should describe where the difference is, e.g. "status", "patients[1].status",
//   or "" for a top-level scalar mismatch.
// - Return `[]` if the two values are equivalent.

export interface Difference {
  path: string;
  expected: unknown;
  actual: unknown;
}

export function diffObjects(expected: unknown, actual: unknown): Difference[] {
  throw new Error('Not implemented');
}
