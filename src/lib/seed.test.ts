import { buildDemoData } from './seed';
import { DataSchema } from './schema';
import { computeStreak, minutesByDay } from './streak';
import { dayKey } from './date';
import { weekMinutes } from './progress';

describe('demo data', () => {
  const now = new Date('2026-03-10T20:30:00');
  const data = buildDemoData(now);

  it('passes schema validation', () => {
    const res = DataSchema.safeParse(data);
    if (!res.success) console.error(res.error.issues.slice(0, 3));
    expect(res.success).toBe(true);
  });

  it('is deterministic', () => {
    expect(buildDemoData(now).sessions.length).toBe(data.sessions.length);
  });

  it('has a live streak and a busy week', () => {
    const streak = computeStreak(minutesByDay(data.sessions), { today: dayKey(now), minMinutes: 10 });
    expect(streak.current).toBeGreaterThanOrEqual(7);
    expect(weekMinutes(data.sessions, dayKey(now))).toBeGreaterThan(60);
  });

  it('includes two active roadmaps, courses, decks and goals', () => {
    expect(data.roadmaps.filter((r) => r.active)).toHaveLength(2);
    expect(data.courses.length).toBeGreaterThanOrEqual(4);
    expect(data.cards.length).toBeGreaterThan(30);
    expect(data.goals.length).toBe(3);
    expect(data.plan.filter((p) => p.date === dayKey(now))).toHaveLength(3);
  });
});
