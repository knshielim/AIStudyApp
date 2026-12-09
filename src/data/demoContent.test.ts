import {
  demoCourses,
  demoDecks,
  demoJournal,
  demoNotes,
  demoProjects,
  demoWeeklyReviews,
} from './demoContent';
import { interviewQuestions } from './interviewQuestions';

const nonEmpty = (s: string | undefined) => typeof s === 'string' && s.trim().length > 0;
const ROADMAPS = ['frontend-react', 'mobile-flutter', 'cloud-fundamentals', 'data-ai-python'];

describe('demo courses', () => {
  it('has 4–5 well-formed courses', () => {
    expect(demoCourses.length).toBeGreaterThanOrEqual(4);
    expect(demoCourses.length).toBeLessThanOrEqual(5);
    for (const c of demoCourses) {
      expect(nonEmpty(c.title) && nonEmpty(c.provider) && nonEmpty(c.skill)).toBe(true);
      expect(c.color).toMatch(/^#[0-9a-f]{6}$/i);
      expect(c.icon).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(c.progress).toBeGreaterThanOrEqual(0);
      expect(c.progress).toBeLessThanOrEqual(1);
      expect(c.modules.length).toBeGreaterThanOrEqual(3);
      expect(c.modules.length).toBeLessThanOrEqual(8);
      for (const m of c.modules) {
        expect(nonEmpty(m.title)).toBe(true);
        expect(m.lessons.length).toBeGreaterThanOrEqual(3);
        expect(m.lessons.length).toBeLessThanOrEqual(8);
        for (const l of m.lessons) {
          expect(nonEmpty(l.title)).toBe(true);
          expect(l.minutes).toBeGreaterThanOrEqual(5);
          expect(l.minutes).toBeLessThanOrEqual(60);
        }
      }
    }
  });

  it('progress matches status at the extremes', () => {
    for (const c of demoCourses) {
      if (c.status === 'completed') expect(c.progress).toBe(1);
      if (c.status === 'planned') expect(c.progress).toBe(0);
    }
  });
});

describe('demo decks', () => {
  it('has 4 decks with non-empty cards', () => {
    expect(demoDecks).toHaveLength(4);
    for (const d of demoDecks) {
      expect(nonEmpty(d.title) && nonEmpty(d.description) && nonEmpty(d.skill)).toBe(true);
      expect(d.cards.length).toBeGreaterThanOrEqual(8);
      for (const card of d.cards) expect(nonEmpty(card.front) && nonEmpty(card.back)).toBe(true);
    }
  });
});

describe('demo notes, journal, projects, reviews', () => {
  it('has 6 rich markdown notes', () => {
    expect(demoNotes).toHaveLength(6);
    for (const n of demoNotes) {
      expect(nonEmpty(n.title) && nonEmpty(n.content)).toBe(true);
      expect(n.tags.length).toBeGreaterThan(0);
      expect(n.content).toMatch(/^# /m);
    }
    const all = demoNotes.map((n) => n.content).join('\n');
    expect(all).toMatch(/```(js|tsx|dart)\n/);
    expect(all).toMatch(/^- \[[ x]\] /m);
    expect(all).toMatch(/^> /m);
  });

  it('has journal entries within the last 50 days', () => {
    expect(demoJournal.length).toBeGreaterThanOrEqual(10);
    for (const j of demoJournal) {
      expect(nonEmpty(j.text)).toBe(true);
      expect(j.daysAgo).toBeGreaterThanOrEqual(0);
      expect(j.daysAgo).toBeLessThanOrEqual(50);
    }
  });

  it('has 4 projects pointing at known roadmaps', () => {
    expect(demoProjects).toHaveLength(4);
    for (const p of demoProjects) {
      expect(nonEmpty(p.title) && nonEmpty(p.description)).toBe(true);
      expect(ROADMAPS).toContain(p.roadmapId);
      expect(p.stageIndex).toBeGreaterThanOrEqual(0);
      expect(p.checklist.length).toBeGreaterThan(0);
    }
  });

  it('has 3 weekly reviews with mood 1–5', () => {
    expect(demoWeeklyReviews).toHaveLength(3);
    for (const r of demoWeeklyReviews) {
      expect(nonEmpty(r.learned) && nonEmpty(r.blockers) && nonEmpty(r.nextFocus)).toBe(true);
      expect(r.mood).toBeGreaterThanOrEqual(1);
      expect(r.mood).toBeLessThanOrEqual(5);
    }
  });
});

describe('interview questions', () => {
  it('has ~40 questions with unique ids and non-empty fields', () => {
    expect(interviewQuestions.length).toBeGreaterThanOrEqual(35);
    const ids = interviewQuestions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of interviewQuestions) {
      expect(q.id).toMatch(/^iq-\d+$/);
      expect(nonEmpty(q.question) && nonEmpty(q.hint) && nonEmpty(q.answer)).toBe(true);
    }
  });

  it('covers every category', () => {
    const cats = new Set(interviewQuestions.map((q) => q.category));
    for (const c of [
      'JavaScript',
      'React',
      'DSA',
      'System Design',
      'Behavioral',
      'Flutter',
      'Cloud',
    ]) {
      expect(cats.has(c as (typeof interviewQuestions)[number]['category'])).toBe(true);
    }
  });
});
