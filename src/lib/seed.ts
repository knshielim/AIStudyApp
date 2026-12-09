import { addDays, setHours, setMinutes } from 'date-fns';
import { demoCourses, demoDecks, demoJournal, demoNotes, demoProjects, demoWeeklyReviews } from '@/data/demoContent';
import { getBundledRoadmap } from '@/data/roadmaps';
import { emptyData } from '@/store/defaults';
import { addDaysKey, dayKey, weekStartKey } from './date';
import { seededRandom } from './id';
import type { AppData, Card, Course, PlanItem, Roadmap, SessionType, StudySession } from './schema';

/**
 * Deterministic, realistic demo data (~90 days of history) relative to `now`,
 * so every chart, streak and insight has something to show.
 */
export function buildDemoData(now = new Date(), name = 'Keisha'): AppData {
  const rand = seededRandom(20261209);
  const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)];
  const today = dayKey(now);
  const iso = (daysAgo: number, h = 19, m = 0) => setMinutes(setHours(addDays(now, -daysAgo), h), m).toISOString();
  const data = emptyData(now);
  let n = 0;
  const id = (p: string) => `${p}_demo${++n}`;

  data.profile = {
    ...data.profile,
    name,
    avatar: '🦉',
    weeklyHourGoal: 8,
    studyDays: [1, 2, 3, 4, 5, 6, 0],
    studyWindows: [
      { start: '07:00', end: '08:00' },
      { start: '19:00', end: '22:00' },
    ],
    onboarded: true,
    freezeTokens: 2,
    createdAt: iso(90),
  };

  // ── Roadmaps: Frontend (React) + Flutter with realistic progress ──
  const markDone = (r: Roadmap, stageIdx: number, upTo: number, inProgress = -1, daysAgoBase = 60): Roadmap => ({
    ...r,
    active: true,
    createdAt: iso(90),
    stages: r.stages.map((s, i) => {
      if (i !== stageIdx) return s;
      return {
        ...s,
        topics: s.topics.map((t, j) =>
          j < upTo
            ? { ...t, status: 'done' as const, completedAt: iso(Math.max(1, daysAgoBase - j * 3)) }
            : j === inProgress
              ? { ...t, status: 'in_progress' as const }
              : t,
        ),
      };
    }),
  });
  let fe = getBundledRoadmap('frontend-react')!;
  fe = markDone(fe, 0, 99, -1, 80);
  fe = markDone(fe, 1, 99, -1, 45);
  fe = markDone(fe, 2, 0, 0, 10);
  let fl = getBundledRoadmap('mobile-flutter')!;
  fl = markDone(fl, 0, 99, -1, 40);
  fl = markDone(fl, 1, 2, 2, 12);
  data.roadmaps = [fe, fl];

  // ── Courses ──
  data.courses = demoCourses.map((c, ci): Course => {
    const lessonsTotal = c.modules.reduce((a, m) => a + m.lessons.length, 0);
    let remainingDone = Math.round(lessonsTotal * c.progress);
    let k = 0;
    return {
      id: `course_demo${ci + 1}`,
      title: c.title,
      provider: c.provider,
      url: c.url,
      color: c.color,
      icon: c.icon,
      skill: c.skill,
      status: c.status,
      rating: c.rating,
      notes: c.notes,
      createdAt: iso(85 - ci * 6),
      deadline: c.status === 'active' ? addDaysKey(today, 21 + ci * 14) : undefined,
      modules: c.modules.map((m, mi) => ({
        id: `course_demo${ci + 1}_m${mi + 1}`,
        title: m.title,
        lessons: m.lessons.map((l, li) => {
          const done = remainingDone-- > 0;
          k++;
          return {
            id: `course_demo${ci + 1}_m${mi + 1}_l${li + 1}`,
            title: l.title,
            minutes: l.minutes,
            done,
            doneAt: done ? iso(Math.max(1, 70 - k * 2)) : undefined,
          };
        }),
      })),
    };
  });

  // ── Study sessions: 90 days, denser and more consistent recently ──
  const topicPool = data.roadmaps.flatMap((r) => r.stages.flatMap((s) => s.topics.filter((t) => t.status !== 'todo').map((t) => ({ r, t }))));
  const activeCourses = data.courses.filter((c) => c.status !== 'planned');
  const types: SessionType[] = ['learn', 'learn', 'practice', 'practice', 'review', 'project'];
  const sessions: StudySession[] = [];
  for (let d = 89; d >= 0; d--) {
    const date = addDays(now, -d);
    const weekend = [0, 6].includes(date.getDay());
    const recent = d <= 8;
    const p = recent ? 1 : d < 56 ? (weekend ? 0.85 : 0.68) : 0.4;
    if (d === 0 && now.getHours() < 12) continue; // leave today open in the morning
    if (rand() > p) continue;
    const count = weekend ? 1 + Math.floor(rand() * 3) : 1 + Math.floor(rand() * 2);
    for (let i = 0; i < count; i++) {
      const morning = rand() < (weekend ? 0.45 : 0.18);
      const hour = morning ? 7 + Math.floor(rand() * 3) : weekend ? 13 + Math.floor(rand() * 8) : 19 + Math.floor(rand() * 4);
      const minute = pick([0, 10, 15, 25, 30, 45]);
      const base = weekend ? 45 : 30;
      const minutes = Math.round((base + rand() * 40) / 5) * 5;
      const start = setMinutes(setHours(date, Math.min(23, hour + i * 1)), minute);
      if (d === 0 && start > now) continue;
      const late = start.getHours() >= 21;
      const useCourse = rand() < 0.35 && activeCourses.length > 0;
      const tp = pick(topicPool);
      const course = pick(activeCourses);
      const fromTimer = rand() < 0.55;
      sessions.push({
        id: id('ses'),
        start: start.toISOString(),
        end: new Date(start.getTime() + minutes * 60000).toISOString(),
        minutes,
        type: pick(types),
        source: fromTimer ? 'timer' : rand() < 0.5 ? 'plan' : 'manual',
        focusRating: Math.max(1, Math.min(5, Math.round((late ? 3 : 4) + (rand() - 0.5) * 2))),
        ...(useCourse ? { courseId: course.id, title: course.title } : { topicId: tp.t.id, roadmapId: tp.r.id, title: tp.t.title }),
      });
    }
  }
  data.sessions = sessions;

  // ── Plan: today (matches the dashboard reference) + recent history + next days ──
  const fTopic = (title: string) => fe.stages.flatMap((s) => s.topics).find((t) => t.title === title);
  const comp = fTopic('React Components');
  const es6 = fTopic('JavaScript ES6+');
  const plan: PlanItem[] = [
    { id: id('plan'), date: today, start: '19:00', minutes: 30, title: 'Learn: React Components', type: 'learn', roadmapId: fe.id, topicId: comp?.id, skill: 'React', done: false, reason: 'Next topic in your Frontend roadmap.' },
    { id: id('plan'), date: today, start: '19:40', minutes: 45, title: 'Practice: Build a Card Component', type: 'practice', roadmapId: fe.id, topicId: comp?.id, skill: 'React', done: false, reason: 'Practice right after learning locks it in.' },
    { id: id('plan'), date: today, start: '20:35', minutes: 20, title: 'Review: JavaScript ES6+', type: 'review', roadmapId: fe.id, topicId: es6?.id, skill: 'JavaScript', done: true, reason: 'Spaced review of a completed topic.' },
  ];
  const historyTitles: [string, SessionType, string][] = [
    ['Learn: Flutter layouts', 'learn', 'Flutter'],
    ['Practice: JS array drills', 'practice', 'JavaScript'],
    ['Review: Dart flashcards', 'review', 'Dart'],
    ['Course: React hooks lesson', 'learn', 'React'],
    ['Project: Portfolio polish', 'project', 'React'],
  ];
  for (let d = 13; d >= 1; d--) {
    const date = addDaysKey(today, -d);
    for (let i = 0; i < 2; i++) {
      const [title, type, skill] = pick(historyTitles);
      plan.push({ id: id('plan'), date, start: i ? '20:15' : '19:15', minutes: pick([25, 30, 45]), title, type, skill, done: rand() < 0.75 });
    }
  }
  const upcoming: [string, SessionType, string, number][] = [
    ['Learn: Props & composition', 'learn', 'React', 40],
    ['Practice: Profile card grid', 'practice', 'React', 45],
    ['Review: Flexbox & Grid', 'review', 'CSS', 20],
    ['Learn: Flutter stateful widgets', 'learn', 'Flutter', 35],
    ['Review: React Hooks deck', 'review', 'React', 15],
  ];
  for (let d = 1; d <= 3; d++)
    upcoming.slice(d - 1, d + 1).forEach(([title, type, skill, minutes], i) =>
      plan.push({ id: id('plan'), date: addDaysKey(today, d), start: i ? '20:00' : '19:00', minutes, title, type, skill, done: false }),
    );
  // Mark history sessions for done items so the plan and log agree.
  for (const p of plan.filter((p) => p.done && p.date < today)) {
    const start = new Date(`${p.date}T${p.start ?? '19:00'}:00`);
    const s: StudySession = { id: id('ses'), start: start.toISOString(), end: new Date(start.getTime() + p.minutes * 60000).toISOString(), minutes: p.minutes, type: p.type, source: 'plan', title: p.title, skill: p.skill, focusRating: 4 };
    data.sessions.push(s);
    p.sessionId = s.id;
  }
  const reviewItem = plan[2];
  const rs: StudySession = { id: id('ses'), start: iso(0, 7, 20), end: iso(0, 7, 40), minutes: 20, type: 'review', source: 'plan', title: reviewItem.title, topicId: es6?.id, roadmapId: fe.id, skill: 'JavaScript', focusRating: 4 };
  if (new Date(rs.start) <= now) {
    data.sessions.push(rs);
    reviewItem.sessionId = rs.id;
  } else reviewItem.done = false;
  data.plan = plan;
  data.sessions.sort((a, b) => a.start.localeCompare(b.start));

  // ── Calendar events ──
  const ws = weekStartKey(today);
  data.events = [
    { id: id('evt'), title: 'Mobile App Dev — final exam', kind: 'exam', date: addDaysKey(today, 12), start: '09:00', end: '11:00', color: '#e11d48' },
    { id: id('evt'), title: 'Capstone API milestone due', kind: 'deadline', date: addDaysKey(today, 19), color: '#d97706' },
    { id: id('evt'), title: 'React portfolio review with mentor', kind: 'deadline', date: addDaysKey(today, 5), start: '16:00', end: '16:30', color: '#2563eb' },
    { id: id('evt'), title: 'Deep work: Flutter', kind: 'study', date: ws, start: '18:00', end: '19:00', repeatWeekdays: [2, 4], color: '#0f766e' },
  ];

  // ── Goals ──
  data.goals = [
    { id: id('goal'), title: 'Learn React', description: 'Finish Frontend roadmap stages 3–4 (React Basics + React Projects).', metric: 'topics', target: fe.stages[2].topics.length + fe.stages[3].topics.length, deadline: addDaysKey(today, 38), weeklyHours: 6, links: { roadmapId: fe.id, stageIds: [fe.stages[2].id, fe.stages[3].id] }, createdAt: iso(14) },
    { id: id('goal'), title: 'Study 60 hours this semester', metric: 'hours', target: 60, deadline: addDaysKey(today, 30), weeklyHours: 8, links: {}, createdAt: iso(60) },
    { id: id('goal'), title: 'Finish the Flutter university module', metric: 'lessons', target: data.courses[1].modules.reduce((a, m) => a + m.lessons.length, 0), deadline: addDaysKey(today, 12), weeklyHours: 4, links: { courseIds: [data.courses[1].id] }, createdAt: iso(50) },
  ];

  // ── Flashcards with varied SRS state + a review log ──
  const cards: Card[] = [];
  data.decks = demoDecks.map((d, di) => {
    const deckId = `deck_demo${di + 1}`;
    d.cards.forEach((c, ci) => {
      const reps = Math.floor(rand() * 5);
      const interval = reps === 0 ? 0 : [1, 3, 6, 14, 30][reps];
      const dueOffset = reps === 0 ? 0 : Math.floor(rand() * interval * 1.4) - Math.floor(interval * 0.4);
      cards.push({ id: `card_demo${di + 1}_${ci + 1}`, deckId, front: c.front, back: c.back, ease: +(2.2 + rand() * 0.5).toFixed(2), interval, reps, lapses: rand() < 0.2 ? 1 : 0, due: addDaysKey(today, Math.max(-3, Math.min(dueOffset, 25))), createdAt: iso(60 - di * 8) });
    });
    return { id: deckId, title: d.title, description: d.description, color: d.color, createdAt: iso(60 - di * 8) };
  });
  data.cards = cards;
  for (let i = 0; i < 130; i++) {
    const c = pick(cards);
    data.reviews.push({ id: id('rev'), cardId: c.id, at: iso(Math.floor(rand() * 50) + 1, 8 + Math.floor(rand() * 12)), rating: pick([2, 3, 3, 3, 4, 1]) });
  }

  // ── Notes, journal, projects, weekly reviews ──
  data.notes = demoNotes.map((nt, i) => ({ id: `note_demo${i + 1}`, title: nt.title, content: nt.content, tags: nt.tags, pinned: nt.pinned, links: {}, createdAt: iso(50 - i * 6), updatedAt: iso(30 - i * 4) }));
  data.journal = demoJournal.map((j, i) => ({ id: `til_demo${i + 1}`, date: addDaysKey(today, -j.daysAgo), text: j.text, tags: j.tags, createdAt: iso(j.daysAgo, 21) }));
  data.projects = demoProjects.map((p, i) => {
    const r = data.roadmaps.find((x) => x.id === p.roadmapId) ?? getBundledRoadmap(p.roadmapId);
    return {
      id: `proj_demo${i + 1}`,
      title: p.title,
      description: p.description,
      roadmapId: p.roadmapId,
      stageId: r?.stages[p.stageIndex]?.id,
      status: p.status,
      repoUrl: p.repoUrl,
      demoUrl: p.demoUrl,
      tech: p.tech,
      checklist: p.checklist.map((c, ci) => ({ id: `proj_demo${i + 1}_c${ci + 1}`, ...c })),
      createdAt: iso(70 - i * 10),
      shippedAt: p.status === 'shipped' ? iso(20) : undefined,
    };
  });
  data.weeklyReviews = demoWeeklyReviews.map((w, i) => ({ id: `wr_demo${i + 1}`, weekStart: addDaysKey(ws, -7 * (w.weeksAgo + 1)), learned: w.learned, blockers: w.blockers, nextFocus: w.nextFocus, mood: w.mood, createdAt: iso(7 * (w.weeksAgo + 1) - 6, 21) }));
  data.frozenDays = [];
  data.isDemo = true;
  return data;
}
