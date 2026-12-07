import { describe, expect, it } from 'vitest';
import { parsePupilCsv } from './csv.js';
import { averageTp, monthStats, pct } from './util.js';

describe('parsePupilCsv', () => {
  it('skips the header and maps L/P genders', () => {
    const rows = parsePupilCsv('Nama,MyKid,Jantina\nAli bin Abu,160101-10-1111,L\nSiti,160202-10-2222,P\n');
    expect(rows).toEqual([
      { name: 'Ali bin Abu', mykid: '160101-10-1111', gender: 'M' },
      { name: 'Siti', mykid: '160202-10-2222', gender: 'F' },
    ]);
  });

  it('handles quoted commas, BOM and CRLF', () => {
    const rows = parsePupilCsv('﻿"Tan, Wei Ling",123,F\r\n\r\n');
    expect(rows).toEqual([{ name: 'Tan, Wei Ling', mykid: '123', gender: 'F' }]);
  });

  it('defaults missing fields', () => {
    expect(parsePupilCsv('Ahmad')).toEqual([{ name: 'Ahmad', mykid: '', gender: 'M' }]);
  });
});

describe('attendance and PBD helpers', () => {
  const cls = { id: 'c1', students: [{ id: 's1' }, { id: 's2' }] };
  const state = { attendance: { c1: { '2026-11-02': { s1: 'P', s2: 'A' }, '2026-11-03': { s1: 'P' }, '2026-12-01': { s1: 'A' } } } };

  it('counts one month only and ignores unmarked', () => {
    const ms = monthStats(state, cls, '2026-11');
    expect(ms.dates).toEqual(['2026-11-02', '2026-11-03']);
    expect(ms.rows[0]).toMatchObject({ p: 2, a: 0 });
    expect(ms.rows[1]).toMatchObject({ p: 0, a: 1 });
  });

  it('formats percentages', () => {
    expect(pct(0, 0)).toBe('–');
    expect(pct(19, 1)).toBe('95%');
  });

  it('averages TP over marked components', () => {
    const rec = { comps: [{ id: 'a' }, { id: 'b' }, { id: 'c' }], marks: { s1: { a: 3, b: 4 } } };
    expect(averageTp(rec, 's1')).toBe(4);
    expect(averageTp(rec, 's2')).toBeUndefined();
  });
});
