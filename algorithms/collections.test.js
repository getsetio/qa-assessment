import { describe, it, expect } from 'vitest';
import { dedupeBy, groupBy, differenceBy } from './collections.js';

const alice = { id: '1', name: 'Alice Nguyen' };
const bob = { id: '2', name: 'Bob Smith' };
const carol = { id: '3', name: 'Carol Diaz' };

describe('dedupeBy', () => {
  it('removes duplicates by key, keeping the first occurrence', () => {
    const aliceAgain = { id: '1', name: 'Alice N. (dup)' };
    const result = dedupeBy([alice, bob, aliceAgain], (p) => p.id);
    expect(result).toEqual([alice, bob]);
  });

  it('returns the same items when there are no duplicates', () => {
    const result = dedupeBy([alice, bob, carol], (p) => p.id);
    expect(result).toEqual([alice, bob, carol]);
  });

  it('returns an empty array for empty input', () => {
    expect(dedupeBy([], (p) => p.id)).toEqual([]);
  });
});

describe('groupBy', () => {
  it('groups items by key, preserving order within each group', () => {
    const records = [
      { status: 'active', name: 'a' },
      { status: 'inactive', name: 'b' },
      { status: 'active', name: 'c' },
    ];
    const grouped = groupBy(records, (r) => r.status);
    expect(grouped).toEqual({
      active: [
        { status: 'active', name: 'a' },
        { status: 'active', name: 'c' },
      ],
      inactive: [{ status: 'inactive', name: 'b' }],
    });
  });

  it('returns an empty object for empty input', () => {
    expect(groupBy([], (p) => p.id)).toEqual({});
  });
});

describe('differenceBy', () => {
  it('returns items in a whose key is not present in b', () => {
    const a = [alice, bob, carol];
    const b = [bob];
    expect(differenceBy(a, b, (p) => p.id)).toEqual([alice, carol]);
  });

  it('returns an empty array when every item in a is present in b', () => {
    const a = [alice, bob];
    const b = [alice, bob, carol];
    expect(differenceBy(a, b, (p) => p.id)).toEqual([]);
  });

  it('returns all of a when b is empty', () => {
    expect(differenceBy([alice, bob], [], (p) => p.id)).toEqual([alice, bob]);
  });
});
