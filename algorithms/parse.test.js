import { describe, it, expect } from 'vitest';
import { parseCsv } from './parse.js';

describe('parseCsv', () => {
  it('parses a header row and data rows into records', () => {
    const input = 'name,status\nAlice Nguyen,active\nBob Smith,inactive';
    expect(parseCsv(input)).toEqual([
      { name: 'Alice Nguyen', status: 'active' },
      { name: 'Bob Smith', status: 'inactive' },
    ]);
  });

  it('trims whitespace around headers and values', () => {
    const input = ' name , status \n Alice Nguyen , active ';
    expect(parseCsv(input)).toEqual([{ name: 'Alice Nguyen', status: 'active' }]);
  });

  it('skips blank lines', () => {
    const input = 'name,status\n\nAlice Nguyen,active\n\nBob Smith,inactive\n';
    expect(parseCsv(input)).toEqual([
      { name: 'Alice Nguyen', status: 'active' },
      { name: 'Bob Smith', status: 'inactive' },
    ]);
  });

  it('returns an empty array for header-only input', () => {
    expect(parseCsv('name,status')).toEqual([]);
  });

  it('supports more than two columns', () => {
    const input = 'id,name,status\n1,Alice Nguyen,active';
    expect(parseCsv(input)).toEqual([{ id: '1', name: 'Alice Nguyen', status: 'active' }]);
  });
});
