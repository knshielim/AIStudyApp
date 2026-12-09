import { computeStreak, freezeCandidates, minutesByDay } from './streak';

const at = (d: string, minutes: number) => ({ start: `${d}T19:00:00`, minutes });

describe('streak', () => {
  const today = '2026-03-10';

  it('counts consecutive days ending today', () => {
    const map = minutesByDay([at('2026-03-08', 30), at('2026-03-09', 20), at('2026-03-10', 15)]);
    const s = computeStreak(map, { today, minMinutes: 10 });
    expect(s.current).toBe(3);
    expect(s.todayDone).toBe(true);
    expect(s.atRisk).toBe(false);
  });

  it('keeps the streak alive (at risk) when today has not been studied yet', () => {
    const map = minutesByDay([at('2026-03-08', 30), at('2026-03-09', 20)]);
    const s = computeStreak(map, { today, minMinutes: 10 });
    expect(s.current).toBe(2);
    expect(s.atRisk).toBe(true);
  });

  it('respects the minimum viable day', () => {
    const map = minutesByDay([at('2026-03-09', 5), at('2026-03-10', 30)]);
    expect(computeStreak(map, { today, minMinutes: 10 }).current).toBe(1);
    expect(computeStreak(map, { today, minMinutes: 5 }).current).toBe(2);
  });

  it('sums multiple sessions in a day', () => {
    const map = minutesByDay([at('2026-03-10', 5), at('2026-03-10', 6)]);
    expect(computeStreak(map, { today, minMinutes: 10 }).current).toBe(1);
  });

  it('bridges gaps with frozen days', () => {
    const map = minutesByDay([at('2026-03-07', 30), at('2026-03-08', 30), at('2026-03-10', 30)]);
    expect(computeStreak(map, { today, minMinutes: 10 }).current).toBe(1);
    expect(computeStreak(map, { today, minMinutes: 10, frozenDays: ['2026-03-09'] }).current).toBe(4);
  });

  it('computes the longest streak in history', () => {
    const days = ['2026-02-01', '2026-02-02', '2026-02-03', '2026-02-04', '2026-02-10', '2026-03-10'];
    const s = computeStreak(minutesByDay(days.map((d) => at(d, 20))), { today, minMinutes: 10 });
    expect(s.longest).toBe(4);
    expect(s.current).toBe(1);
  });

  it('returns zero for no data', () => {
    const s = computeStreak(new Map(), { today, minMinutes: 10 });
    expect(s).toMatchObject({ current: 0, longest: 0, atRisk: false });
  });

  describe('freezeCandidates', () => {
    const map = minutesByDay([at('2026-03-07', 30), at('2026-03-08', 30)]);
    it('suggests freezing a bridgeable gap', () => {
      expect(freezeCandidates(map, { today, minMinutes: 10, frozenDays: [], tokens: 2 })).toEqual(['2026-03-09']);
    });
    it('does nothing without tokens', () => {
      expect(freezeCandidates(map, { today, minMinutes: 10, frozenDays: [], tokens: 0 })).toEqual([]);
    });
    it('does nothing when the gap is too large', () => {
      expect(freezeCandidates(map, { today: '2026-03-13', minMinutes: 10, frozenDays: [], tokens: 2 })).toEqual([]);
    });
    it('does nothing when yesterday was studied', () => {
      const m = minutesByDay([at('2026-03-09', 30)]);
      expect(freezeCandidates(m, { today, minMinutes: 10, frozenDays: [], tokens: 2 })).toEqual([]);
    });
    it('does nothing when there is no streak to protect', () => {
      expect(freezeCandidates(new Map(), { today, minMinutes: 10, frozenDays: [], tokens: 2 })).toEqual([]);
    });
  });
});
