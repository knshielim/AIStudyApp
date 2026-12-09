import { addDaysKey, diffDays, fromKey, minutesToTime, timeToMinutes } from '../date';
import { seededRandom } from '../id';
import { goalProgress } from '../goals';
import { nextTopics, skillProgress } from '../roadmap';
import type { AppData, CalendarEvent, Card, PlanItem, Profile, SessionType, StudyWindow } from '../schema';
import { isDue } from '../sm2';
import { sum } from '../utils';
import { weekdayDistribution } from '../progress';

export type Intensity = Profile['intensity'];
export const intensityFactor: Record<Intensity, number> = { light: 0.7, balanced: 1, intense: 1.3 };

export interface PlanInput {
  data: Pick<AppData, 'profile' | 'roadmaps' | 'courses' | 'goals' | 'cards' | 'plan' | 'events' | 'sessions' | 'projects'>;
  start: string;
  days?: number;
  intensity?: Intensity;
  seed?: number;
}

export interface Task {
  key: string;
  title: string;
  type: SessionType;
  minutes: number;
  priority: number;
  reason: string;
  skill?: string;
  roadmapId?: string;
  topicId?: string;
  courseId?: string;
  lessonId?: string;
  deckId?: string;
  /** Task key that must be scheduled before this one. */
  after?: string;
  /** Scheduled on a specific date only (e.g. flashcards due that day). */
  date?: string;
}

export interface PlanResult {
  items: PlanItem[];
  reasoning: string[];
  totalMinutes: number;
  budgetMinutes: number;
  byType: Record<SessionType, number>;
}

const typeOrder: SessionType[] = ['learn', 'practice', 'review', 'project'];

/** Occupied [start,end) minute ranges on a date from events (incl. weekly repeats) and existing plan items. */
export function busyRanges(date: string, events: CalendarEvent[], plan: PlanItem[]) {
  const wd = fromKey(date).getDay();
  const ranges: [number, number][] = [];
  for (const e of events) {
    const occurs = e.date === date || (e.repeatWeekdays?.includes(wd) && e.date <= date && (!e.until || date <= e.until));
    if (!occurs) continue;
    if (!e.start) {
      if (e.kind === 'exam') ranges.push([0, 24 * 60]); // keep exam days free
      continue;
    }
    ranges.push([timeToMinutes(e.start), e.end ? timeToMinutes(e.end) : timeToMinutes(e.start) + 60]);
  }
  for (const p of plan) if (p.date === date && p.start) ranges.push([timeToMinutes(p.start), timeToMinutes(p.start) + p.minutes]);
  return ranges.sort((a, b) => a[0] - b[0]);
}

/** Find the earliest free slot of `minutes` within the windows starting at or after `from`. */
export function findSlot(windows: StudyWindow[], busy: [number, number][], minutes: number, from = 0) {
  for (const w of [...windows].sort((a, b) => a.start.localeCompare(b.start))) {
    let cursor = Math.max(timeToMinutes(w.start), from);
    const end = timeToMinutes(w.end);
    for (const [bs, be] of busy) {
      if (be <= cursor) continue;
      if (bs >= cursor + minutes) break;
      cursor = Math.max(cursor, be);
    }
    if (cursor + minutes <= end) return cursor;
  }
  return null;
}

export function buildTasks(input: PlanInput, today: string): { tasks: Task[]; notes: string[] } {
  const { data } = input;
  const notes: string[] = [];
  const tasks: Task[] = [];
  const goals = data.goals.map((g) => ({ g, p: goalProgress(g, data, today) })).filter((x) => x.p.status !== 'completed');
  const skills = new Map(skillProgress(data.roadmaps).map((s) => [s.skill, s.percent]));

  const goalBoost = (roadmapId?: string, stageId?: string, courseId?: string) => {
    let boost = 0;
    let why = '';
    for (const { g, p } of goals) {
      const l = g.links ?? {};
      const hit =
        (roadmapId && l.roadmapId === roadmapId && (!l.stageIds?.length || (stageId && l.stageIds.includes(stageId)))) ||
        (courseId && l.courseIds?.includes(courseId));
      if (!hit) continue;
      const urgency = 30 / Math.max(3, p.daysLeft);
      const behind = p.status === 'behind' || p.status === 'overdue' ? 1.6 : 1;
      const b = (10 + urgency * 10) * behind;
      if (b > boost) {
        boost = b;
        why = `supports “${g.title}” (due in ${p.daysLeft} days${p.status === 'behind' ? ', currently behind' : ''})`;
      }
    }
    return { boost, why };
  };

  // 1) Roadmap topics: learn → practice, in prerequisite order.
  for (const roadmap of data.roadmaps.filter((r) => r.active)) {
    nextTopics(roadmap, 5).forEach(({ topic, stage }, idx) => {
      const { boost, why } = goalBoost(roadmap.id, stage.id);
      const weak = topic.skill ? 100 - (skills.get(topic.skill) ?? 50) : 50;
      const base = 60 - idx * 8 + boost + weak * 0.1 + (topic.status === 'in_progress' ? 6 : 0);
      const parts = Math.max(1, Math.ceil(topic.estMinutes / 50));
      const partMin = Math.max(20, Math.round(topic.estMinutes / parts / 5) * 5);
      let prev: string | undefined;
      for (let i = 0; i < Math.min(parts, 3); i++) {
        const key = `learn:${topic.id}:${i}`;
        tasks.push({
          key,
          title: `Learn: ${topic.title}${parts > 1 ? ` (part ${i + 1})` : ''}`,
          type: 'learn',
          minutes: Math.min(60, partMin),
          priority: base - i * 2,
          reason: why ? `Next in ${stage.title}; ${why}.` : `Next unlocked topic in ${stage.title} (${roadmap.title}).`,
          skill: topic.skill,
          roadmapId: roadmap.id,
          topicId: topic.id,
          after: prev,
        });
        prev = key;
      }
      if (topic.practice) {
        tasks.push({
          key: `practice:${topic.id}`,
          title: `Practice: ${topic.practice.replace(/\.$/, '').slice(0, 70)}`,
          type: 'practice',
          minutes: topic.estMinutes >= 90 ? 45 : 30,
          priority: base - 3,
          reason: 'Practising right after learning turns knowledge into skill.',
          skill: topic.skill,
          roadmapId: roadmap.id,
          topicId: topic.id,
          after: prev,
        });
      }
    });
  }

  // 2) Course lessons, bundled into ~20–50 minute chunks.
  for (const course of data.courses.filter((c) => c.status === 'active')) {
    const open = course.modules.flatMap((m) => m.lessons.filter((l) => !l.done).map((l) => ({ m, l }))).slice(0, 8);
    const { boost, why } = goalBoost(undefined, undefined, course.id);
    const deadlineBoost = course.deadline ? 25 / Math.max(2, diffDays(course.deadline, today)) * 10 : 0;
    let chunk: typeof open = [];
    let prev: string | undefined;
    let n = 0;
    const flush = () => {
      if (!chunk.length) return;
      const minutes = Math.max(15, sum(chunk.map((c) => c.l.minutes)));
      const key = `course:${course.id}:${n}`;
      tasks.push({
        key,
        title: chunk.length === 1 ? `Course: ${chunk[0].l.title}` : `Course: ${chunk[0].l.title} +${chunk.length - 1} more`,
        type: 'learn',
        minutes: Math.min(60, Math.round(minutes / 5) * 5),
        priority: 48 - n * 6 + boost + deadlineBoost,
        reason: why ? `Next lessons in ${course.title}; ${why}.` : `Keeps ${course.title} moving${course.deadline ? ` before its ${course.deadline} deadline` : ''}.`,
        skill: course.skill,
        courseId: course.id,
        lessonId: chunk[0].l.id,
        after: prev,
      });
      prev = key;
      n++;
      chunk = [];
    };
    for (const item of open) {
      chunk.push(item);
      if (sum(chunk.map((c) => c.l.minutes)) >= 25) flush();
      if (n >= 3) break;
    }
    if (n < 3) flush();
  }

  // 3) Flashcard reviews on the day cards fall due.
  const days = input.days ?? 7;
  let carry = 0;
  for (let d = 0; d < days; d++) {
    const date = addDaysKey(input.start, d);
    const due = data.cards.filter((c: Card) => (d === 0 ? isDue(c, date) : c.due === date)).length + carry;
    if (due >= 3) {
      tasks.push({
        key: `cards:${date}`,
        title: `Review: ${due} flashcard${due > 1 ? 's' : ''}`,
        type: 'review',
        minutes: Math.min(25, Math.max(10, Math.round(due * 0.8 / 5) * 5)),
        priority: 55,
        reason: 'Spaced repetition works best when reviews happen on the day they’re due.',
        date,
      });
      carry = 0;
    } else carry = due;
  }
  if (data.cards.length) notes.push('Short flashcard reviews are placed on the days cards fall due.');

  // 4) Spaced review of recently completed topics (1–14 days ago).
  const recent = data.roadmaps
    .filter((r) => r.active)
    .flatMap((r) => r.stages.flatMap((s) => s.topics.filter((t) => t.status === 'done' && t.completedAt).map((t) => ({ r, t }))))
    .filter(({ t }) => {
      const ago = diffDays(today, t.completedAt!.slice(0, 10));
      return ago >= 1 && ago <= 21;
    })
    .slice(-4);
  recent.forEach(({ r, t }, i) =>
    tasks.push({
      key: `recap:${t.id}`,
      title: `Review: ${t.title}`,
      type: 'review',
      minutes: 15,
      priority: 40 - i,
      reason: 'A quick recap of a recently finished topic beats the forgetting curve.',
      skill: t.skill,
      roadmapId: r.id,
      topicId: t.id,
    }),
  );

  // 5) One project block for an in-flight portfolio project.
  const project = data.projects.find((p) => p.status === 'building');
  if (project) {
    tasks.push({ key: `project:${project.id}`, title: `Build: ${project.title}`, type: 'project', minutes: 60, priority: 38, reason: 'Projects prove skills — a weekly build block keeps yours shipping.', roadmapId: project.roadmapId });
  }
  return { tasks, notes };
}

/**
 * Constraint-based weekly planner.
 * Greedy placement by priority with: prerequisite ordering, interleaving (no back-to-back same type),
 * a daily cap, study days/windows and existing calendar commitments.
 */
export function generatePlan(input: PlanInput): PlanResult {
  const { data } = input;
  const days = input.days ?? 7;
  const intensity = input.intensity ?? data.profile.intensity;
  const factor = intensityFactor[intensity];
  const rand = seededRandom(input.seed ?? 42);
  const today = input.start;
  const { tasks, notes } = buildTasks(input, today);
  tasks.forEach((t) => (t.priority += rand() * 0.5)); // deterministic tie-breaker

  const studyDays = Array.from({ length: days }, (_, i) => addDaysKey(input.start, i)).filter((d) => data.profile.studyDays.includes(fromKey(d).getDay()));
  const windows = data.profile.studyWindows.length ? data.profile.studyWindows : [{ start: '19:00', end: '22:00' }];
  const existing = data.plan.filter((p) => p.date >= input.start && p.date <= addDaysKey(input.start, days - 1));
  const weekBudget = Math.round(data.profile.weeklyHourGoal * 60 * factor * (days / 7));
  const budget = Math.max(0, weekBudget - sum(existing.map((p) => p.minutes)));
  const cap = Math.round(data.profile.dailyCapMinutes * factor);

  // Weight days by when the learner historically studies (weekends often bigger).
  const dist = weekdayDistribution(data.sessions);
  const totalHist = sum(dist.map((d) => d.minutes));
  const weights = studyDays.map((d) => {
    const wd = fromKey(d).getDay();
    return totalHist > 0 ? 0.5 + (dist[wd].minutes / totalHist) * 7 * 0.5 : 1;
  });
  const wsum = sum(weights) || 1;
  const dayBudget = new Map(studyDays.map((d, i) => [d, Math.min(cap, Math.round((budget * weights[i]) / wsum))]));

  const scheduled = new Set<string>();
  const items: PlanItem[] = [];
  const queue = [...tasks].sort((a, b) => b.priority - a.priority);

  for (const date of studyDays) {
    let remaining = dayBudget.get(date) ?? 0;
    const busy = busyRanges(date, data.events, data.plan);
    if (busy.some(([s, e]) => s === 0 && e === 24 * 60)) continue;
    let lastType: SessionType | undefined;
    let cursor = 0;
    while (remaining >= 10) {
      const eligible = queue.filter(
        (t) => !scheduled.has(t.key) && (!t.after || scheduled.has(t.after)) && (!t.date || t.date === date) && t.minutes <= remaining + 10,
      );
      if (!eligible.length) break;
      // Interleave: prefer a different type than the previous block; date-bound reviews first.
      const pinned = eligible.find((t) => t.date === date);
      const pick = pinned ?? eligible.find((t) => t.type !== lastType) ?? eligible[0];
      const start = findSlot(windows, busy, pick.minutes, cursor);
      if (start === null) break;
      scheduled.add(pick.key);
      busy.push([start, start + pick.minutes]);
      busy.sort((a, b) => a[0] - b[0]);
      cursor = start + pick.minutes + 10; // 10-minute breather between blocks
      remaining -= pick.minutes;
      lastType = pick.type;
      items.push({
        id: `draft_${pick.key}_${date}`,
        date,
        start: minutesToTime(start),
        minutes: pick.minutes,
        title: pick.title,
        type: pick.type,
        roadmapId: pick.roadmapId,
        topicId: pick.topicId,
        courseId: pick.courseId,
        lessonId: pick.lessonId,
        skill: pick.skill,
        reason: pick.reason,
        done: false,
      });
    }
  }

  items.sort((a, b) => (a.date + (a.start ?? '')).localeCompare(b.date + (b.start ?? '')));
  const byType = Object.fromEntries(typeOrder.map((t) => [t, sum(items.filter((i) => i.type === t).map((i) => i.minutes))])) as Record<SessionType, number>;
  const totalMinutes = sum(items.map((i) => i.minutes));

  const reasoning: string[] = [];
  reasoning.push(
    `Target: ${Math.round((weekBudget / 60) * 10) / 10} h (${intensity} intensity, ${data.profile.weeklyHourGoal} h/week goal)${existing.length ? `, minus ${Math.round(sum(existing.map((p) => p.minutes)))} min already planned` : ''}.`,
  );
  const urgent = data.goals
    .map((g) => ({ g, p: goalProgress(g, data, today) }))
    .filter((x) => x.p.status === 'behind' || (x.p.status === 'on_track' && x.p.daysLeft < 21))
    .sort((a, b) => a.p.daysLeft - b.p.daysLeft)[0];
  if (urgent) reasoning.push(`Prioritised work for “${urgent.g.title}” — ${urgent.p.daysLeft} days left and ${urgent.p.percent}% done.`);
  reasoning.push('Topics follow your roadmap’s prerequisite order; each “learn” block is followed by practice.');
  reasoning.push(`Blocks are interleaved (learn → practice → review) and capped at ${cap} min per day.`);
  reasoning.push(`Scheduled only on your study days inside ${windows.map((w) => `${w.start}–${w.end}`).join(' & ')}, around existing events.`);
  reasoning.push(...notes);
  if (totalMinutes < budget * 0.6 && tasks.length > 0) reasoning.push('Some time was left unplanned because your study windows are full — widen them in Settings for more.');
  if (!tasks.length) reasoning.push('Nothing to schedule yet — activate a roadmap or add a course first.');
  return { items, reasoning, totalMinutes, budgetMinutes: budget, byType };
}
