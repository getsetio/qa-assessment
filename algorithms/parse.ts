// TODO(QA): implement parseCsv. See algorithms/README.md for the exercise description.
//
// parseCsv(input) parses a simple comma-separated block of text into an array of
// records. This is the kind of helper you'd reach for when a test fixture is
// authored as plain CSV text.
//
// Rules:
// - The first non-blank line is the header row; its comma-separated values become
//   the object keys for every following row.
// - Each subsequent line becomes one record, mapping header[i] -> value[i].
// - Trim whitespace around every header and value.
// - Skip blank lines (lines that are empty after trimming) anywhere in the input.
// - You do not need to handle quoted fields or commas inside values — plain
//   comma-splitting is fine.

export function parseCsv(input: string): Record<string, string>[] {
  throw new Error('Not implemented');
}
