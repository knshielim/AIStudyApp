import { deckStats, isDue, previewIntervals, reviewCard } from './sm2';

const fresh = { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: '2026-01-01' };
const today = '2026-01-01';

describe('SM-2', () => {
  it('schedules a first "good" review for tomorrow', () => {
    const c = reviewCard(fresh, 3, today);
    expect(c.interval).toBe(1);
    expect(c.reps).toBe(1);
    expect(c.due).toBe('2026-01-02');
  });

  it('grows intervals with repeated good answers', () => {
    let c = reviewCard(fresh, 3, today);
    c = reviewCard(c, 3, today);
    expect(c.interval).toBe(6);
    c = reviewCard(c, 3, today);
    expect(c.interval).toBe(Math.round(6 * c.ease) || c.interval);
    expect(c.interval).toBeGreaterThan(6);
  });

  it('resets on "again" and counts a lapse', () => {
    let c = reviewCard(fresh, 3, today);
    c = reviewCard(c, 3, today);
    c = reviewCard(c, 1, today);
    expect(c.reps).toBe(0);
    expect(c.interval).toBe(1);
    expect(c.lapses).toBe(1);
    expect(c.ease).toBeLessThan(2.5);
  });

  it('never lets ease drop below 1.3', () => {
    let c = { ...fresh };
    for (let i = 0; i < 20; i++) c = reviewCard(c, 1, today);
    expect(c.ease).toBe(1.3);
  });

  it('rewards easy answers with a higher ease', () => {
    expect(reviewCard(fresh, 4, today).ease).toBeGreaterThan(2.5);
    expect(reviewCard(fresh, 4, today).interval).toBe(3);
  });

  it('previews intervals in increasing order', () => {
    const c = reviewCard(reviewCard(fresh, 3, today), 3, today);
    const [again, hard, good, easy] = previewIntervals(c, today);
    expect(again).toBe(1);
    expect(hard).toBeLessThanOrEqual(good);
    expect(good).toBeLessThanOrEqual(easy);
  });

  it('caps the interval at a year', () => {
    const c = reviewCard({ ...fresh, reps: 5, interval: 300, ease: 3 }, 4, today);
    expect(c.interval).toBe(365);
  });

  it('computes due and deck stats', () => {
    expect(isDue({ due: '2025-12-31' }, today)).toBe(true);
    expect(isDue({ due: '2026-01-02' }, today)).toBe(false);
    const stats = deckStats(
      [
        { due: today, interval: 0, reps: 0 },
        { due: '2026-02-01', interval: 30, reps: 4 },
        { due: '2026-01-03', interval: 3, reps: 1 },
      ],
      today,
    );
    expect(stats).toMatchObject({ total: 3, due: 1, fresh: 1, mature: 1, learning: 1, mastery: 33 });
  });
});
