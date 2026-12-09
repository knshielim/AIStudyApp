import { buildDemoData } from '../seed';
import { emptyData } from '@/store/defaults';
import { busyRanges, findSlot, generatePlan } from './scheduler';
import { recommend } from './recommend';
import { generateInsights } from './insights';
import { classify, reply } from './chat';
import { buildQuiz, notePairs } from './quiz';
import { timeToMinutes } from '../date';
import { fromKey } from '../date';

const now = new Date('2026-03-10T20:30:00');
const today = '2026-03-10';
const data = buildDemoData(now);

describe('scheduler', () => {
  it('is deterministic for the same seed', () => {
    const a = generatePlan({ data, start: today, seed: 7 });
    const b = generatePlan({ data, start: today, seed: 7 });
    expect(a.items.map((i) => i.title)).toEqual(b.items.map((i) => i.title));
    expect(a.items.length).toBeGreaterThan(5);
  });

  it('respects the daily cap and study windows', () => {
    const res = generatePlan({ data, start: today, seed: 1 });
    const cap = data.profile.dailyCapMinutes * 1;
    const byDay = new Map<string, number>();
    for (const i of res.items) byDay.set(i.date, (byDay.get(i.date) ?? 0) + i.minutes);
    for (const m of byDay.values()) expect(m).toBeLessThanOrEqual(cap + 10);
    for (const i of res.items) {
      const s = timeToMinutes(i.start!);
      const inWindow = data.profile.studyWindows.some((w) => s >= timeToMinutes(w.start) && s + i.minutes <= timeToMinutes(w.end));
      expect(inWindow).toBe(true);
    }
  });

  it('never overlaps existing commitments', () => {
    const res = generatePlan({ data, start: today, seed: 3 });
    for (const i of res.items) {
      const busy = busyRanges(i.date, data.events, data.plan);
      const s = timeToMinutes(i.start!);
      for (const [bs, be] of busy) expect(s + i.minutes <= bs || s >= be).toBe(true);
    }
  });

  it('only schedules on study days and puts learn before practice for a topic', () => {
    const profile = { ...data.profile, studyDays: [1, 3, 5] };
    const res = generatePlan({ data: { ...data, profile }, start: today, seed: 5 });
    for (const i of res.items) expect([1, 3, 5]).toContain(fromKey(i.date).getDay());
    const firstIdx = (type: string, topicId?: string) => res.items.findIndex((x) => x.type === type && x.topicId === topicId);
    for (const p of res.items.filter((x) => x.type === 'practice' && x.topicId)) {
      const learn = firstIdx('learn', p.topicId);
      if (learn >= 0) expect(learn).toBeLessThan(res.items.indexOf(p));
    }
  });

  it('scales with intensity', () => {
    const light = generatePlan({ data, start: today, intensity: 'light', seed: 2 });
    const intense = generatePlan({ data, start: today, intensity: 'intense', seed: 2 });
    expect(intense.totalMinutes).toBeGreaterThanOrEqual(light.totalMinutes);
  });

  it('avoids back-to-back blocks of the same type when alternatives exist', () => {
    const res = generatePlan({ data, start: today, seed: 9 });
    let same = 0;
    for (let i = 1; i < res.items.length; i++) if (res.items[i].date === res.items[i - 1].date && res.items[i].type === res.items[i - 1].type) same++;
    expect(same).toBeLessThan(res.items.length / 2);
  });

  it('explains itself and handles empty data', () => {
    expect(generatePlan({ data, start: today }).reasoning.length).toBeGreaterThan(3);
    const empty = generatePlan({ data: emptyData(now), start: today });
    expect(empty.items).toEqual([]);
    expect(empty.reasoning.join(' ')).toMatch(/Nothing to schedule/);
  });

  it('finds free slots around busy ranges', () => {
    const w = [{ start: '19:00', end: '21:00' }];
    expect(findSlot(w, [], 30)).toBe(19 * 60);
    expect(findSlot(w, [[19 * 60, 20 * 60]], 30)).toBe(20 * 60);
    expect(findSlot(w, [[19 * 60, 20 * 60 + 45]], 30)).toBeNull();
  });
});

describe('recommendations', () => {
  it('ranks items and prefers ones that fit the time available', () => {
    const recs = recommend(data, today, 25, 6);
    expect(recs.length).toBeGreaterThan(2);
    for (let i = 1; i < recs.length; i++) expect(recs[i - 1].score).toBeGreaterThanOrEqual(recs[i].score);
    const long = recommend(data, today, 180, 6);
    expect(long[0].id).toBeDefined();
  });
  it('returns nothing for empty data', () => {
    expect(recommend(emptyData(now), today)).toEqual([]);
  });
});

describe('insights', () => {
  it('produces several sorted insights from demo data', () => {
    const ins = generateInsights(data, today);
    expect(ins.length).toBeGreaterThanOrEqual(5);
    for (let i = 1; i < ins.length; i++) expect(ins[i - 1].weight).toBeGreaterThanOrEqual(ins[i].weight);
    expect(new Set(ins.map((i) => i.id)).size).toBe(ins.length);
  });
  it('stays quiet without data', () => {
    expect(generateInsights(emptyData(now), today)).toEqual([]);
  });
  it('flags overdue flashcards and at-risk streaks', () => {
    const d = { ...emptyData(now), cards: [{ id: 'c', deckId: 'd', front: 'a', back: 'b', ease: 2.5, interval: 1, reps: 1, lapses: 0, due: '2026-03-01', createdAt: now.toISOString() }], sessions: [{ id: 's', start: '2026-03-09T19:00:00', end: '2026-03-09T19:30:00', minutes: 30, type: 'learn' as const, source: 'manual' as const }] };
    const ids = generateInsights(d, today).map((i) => i.id);
    expect(ids).toContain('overdue');
    expect(ids).toContain('streak-risk');
  });
});

describe('chat intents', () => {
  it.each([
    ['What should I study today?', 'today'],
    ['How many hours did I study this week?', 'hours'],
    ['Am I on track for my goal?', 'goals'],
    ['Make me a plan for the next 3 days', 'plan'],
    ['what is my streak', 'streak'],
    ['any flashcards due?', 'cards'],
    ['quiz me', 'quiz'],
    ['how am I doing', 'insights'],
    ['explain React Components', 'explain'],
    ['hello', 'greeting'],
    ['I have 25 minutes', 'today'],
    ['blorp', 'unknown'],
  ])('classifies “%s” as %s', (msg, intent) => {
    expect(classify(msg).intent).toBe(intent);
  });

  it('extracts the number of days and minutes', () => {
    expect(classify('Make me a plan for the next 3 days').days).toBe(3);
    expect(classify('plan my week').days).toBe(7);
    expect(classify('I have 25 minutes, what should I do').minutes).toBe(25);
  });

  it('answers with data', () => {
    expect(reply('Make me a plan for the next 7 days', data, today, now).plan?.length).toBeGreaterThan(0);
    expect(reply('How many hours did I study this week?', data, today, now).stats?.length).toBe(4);
    expect(reply('What should I study today?', data, today, now).recommendations?.length).toBeGreaterThan(0);
    expect(reply('Am I on track for my goal?', data, today, now).stats?.length).toBe(3);
    expect(reply('explain React Components', data, today, now).text).toMatch(/React Components/);
  });
});

describe('quiz', () => {
  it('builds multiple-choice questions with the right answer among options', () => {
    const q = buildQuiz(data.cards, data.notes, 6, 1);
    expect(q).toHaveLength(6);
    for (const x of q) {
      expect(x.options.length).toBeGreaterThanOrEqual(2);
      expect(x.answer).toBeGreaterThanOrEqual(0);
      expect(new Set(x.options).size).toBe(x.options.length);
    }
  });
  it('extracts term/definition pairs from notes', () => {
    const pairs = notePairs([{ title: 'n', content: '- **Closure** — a function bundled with its lexical environment\n- random line' }]);
    expect(pairs).toEqual([{ term: 'Closure', def: 'a function bundled with its lexical environment', source: 'n' }]);
  });
  it('returns nothing with too little material', () => {
    expect(buildQuiz([], [], 5, 1)).toEqual([]);
  });
});
