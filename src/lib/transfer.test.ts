import { buildDemoData } from './seed';
import { buildExport, parseImport, toCsv } from './transfer';
import { buildIcs } from './ics';
import { repairData, migrate } from './storage';
import { emptyData } from '@/store/defaults';

describe('import / export', () => {
  const data = buildDemoData(new Date('2026-03-10T20:00:00'));

  it('round-trips an export', () => {
    const text = JSON.stringify(buildExport(data));
    const res = parseImport(text);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.sessions.length).toBe(data.sessions.length);
      expect(res.summary.roadmaps).toBe(2);
    }
  });

  it('rejects invalid JSON and invalid shapes', () => {
    expect(parseImport('{nope').ok).toBe(false);
    expect(parseImport('42').ok).toBe(false);
    const bad = parseImport(JSON.stringify({ app: 'cairn', version: 1, data: { ...data, sessions: [{ id: 'x' }] } }));
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toMatch(/sessions/);
  });

  it('rejects files from a newer version', () => {
    const res = parseImport(JSON.stringify({ app: 'cairn', version: 999, data }));
    expect(res.ok).toBe(false);
  });

  it('migrates v0 data that lacks newer collections', () => {
    const { journal: _j, weeklyReviews: _w, frozenDays: _f, badges: _b, projects: _p, ...old } = data;
    const res = parseImport(JSON.stringify({ app: 'cairn', version: 0, data: old }));
    expect(res.ok).toBe(true);
    expect(migrate(old, 0)).toHaveProperty('journal');
  });

  it('repairs partially corrupt data without losing valid records', () => {
    const corrupt = { ...data, notes: [...data.notes, { broken: true }], courses: 'oops' };
    const { data: fixed, repaired, issues } = repairData(corrupt, emptyData());
    expect(repaired).toBe(true);
    expect(issues).toContain('notes');
    expect(fixed.notes.length).toBe(data.notes.length);
    expect(fixed.courses).toEqual([]);
    expect(fixed.sessions.length).toBe(data.sessions.length);
  });

  it('escapes CSV values', () => {
    expect(toCsv([{ a: 'x,y', b: 'he said "hi"', c: 3 }])).toBe('a,b,c\n"x,y","he said ""hi""",3');
    expect(toCsv([])).toBe('');
  });

  it('builds an ICS calendar with recurrence', () => {
    const ics = buildIcs(data.plan.slice(0, 2), data.events);
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=TU,TH');
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(2 + data.events.length);
  });
});
