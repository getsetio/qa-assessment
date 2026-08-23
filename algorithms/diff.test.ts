import { describe, it, expect } from 'vitest';
import { diffObjects } from './diff';

function byPath(diffs: { path: string }[], path: string) {
  return diffs.find((d) => d.path === path);
}

describe('diffObjects', () => {
  it('returns no differences for equal primitives', () => {
    expect(diffObjects(1, 1)).toEqual([]);
    expect(diffObjects('a', 'a')).toEqual([]);
    expect(diffObjects(true, true)).toEqual([]);
  });

  it('reports a top-level scalar mismatch', () => {
    const diffs = diffObjects('expected', 'actual');
    expect(diffs).toHaveLength(1);
    expect(diffs[0]).toEqual({ path: '', expected: 'expected', actual: 'actual' });
  });

  it('returns no differences for equal flat objects', () => {
    expect(diffObjects({ a: 1, b: 'x' }, { a: 1, b: 'x' })).toEqual([]);
  });

  it('reports a changed key at a flat level', () => {
    const diffs = diffObjects({ status: 'active' }, { status: 'inactive' });
    expect(diffs).toHaveLength(1);
    expect(byPath(diffs, 'status')).toEqual({
      path: 'status',
      expected: 'active',
      actual: 'inactive',
    });
  });

  it('reports a key missing from actual', () => {
    const diffs = diffObjects({ a: 1, b: 2 }, { a: 1 });
    expect(diffs).toHaveLength(1);
    expect(byPath(diffs, 'b')).toEqual({ path: 'b', expected: 2, actual: undefined });
  });

  it('reports a key added in actual', () => {
    const diffs = diffObjects({ a: 1 }, { a: 1, b: 2 });
    expect(diffs).toHaveLength(1);
    expect(byPath(diffs, 'b')).toEqual({ path: 'b', expected: undefined, actual: 2 });
  });

  it('recurses into nested objects', () => {
    const expected = { patient: { id: 1, status: 'active' } };
    const actual = { patient: { id: 1, status: 'inactive' } };
    const diffs = diffObjects(expected, actual);
    expect(diffs).toHaveLength(1);
    expect(byPath(diffs, 'patient.status')).toEqual({
      path: 'patient.status',
      expected: 'active',
      actual: 'inactive',
    });
  });

  it('recurses into arrays by index', () => {
    const expected = { patients: [{ status: 'active' }, { status: 'active' }] };
    const actual = { patients: [{ status: 'active' }, { status: 'inactive' }] };
    const diffs = diffObjects(expected, actual);
    expect(diffs).toHaveLength(1);
    expect(byPath(diffs, 'patients[1].status')).toEqual({
      path: 'patients[1].status',
      expected: 'active',
      actual: 'inactive',
    });
  });

  it('reports an extra array element as a difference', () => {
    const diffs = diffObjects({ ids: [1, 2] }, { ids: [1, 2, 3] });
    expect(diffs).toHaveLength(1);
    expect(byPath(diffs, 'ids[2]')).toEqual({ path: 'ids[2]', expected: undefined, actual: 3 });
  });

  it('reports multiple differences across a mixed structure', () => {
    const expected = { name: 'Alice', tags: ['a', 'b'], meta: { active: true } };
    const actual = { name: 'Alicia', tags: ['a', 'c'], meta: { active: false } };
    const diffs = diffObjects(expected, actual);
    const paths = diffs.map((d) => d.path).sort();
    expect(paths).toEqual(['meta.active', 'name', 'tags[1]']);
  });
});
