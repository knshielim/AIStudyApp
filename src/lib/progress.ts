import { addDaysKey, dayKey, rangeKeys, weekStartKey } from './date';
import { findTopic, roadmapProgress } from './roadmap';
import type { Course, PlanItem, Roadmap, StudySession } from './schema';
import { pct, sum } from './utils';

export function courseProgress(course: Pick<Course, 'modules'>) {
  const lessons = course.modules.flatMap((m) => m.lessons);
  const done = lessons.filter((l) => l.done);
  return {
    done: done.length,
    total: lessons.length,
    percent: pct(done.length, lessons.length),
    minutesLeft: sum(lessons.filter((l) => !l.done).map((l) => l.minutes)),
    minutesTotal: sum(lessons.map((l) => l.minutes)),
  };
}

export function nextLesson(course: Course) {
  for (const m of course.modules) for (const l of m.lessons) if (!l.done) return { module: m, lesson: l };
  return undefined;
}

/** Overall progress = average of active roadmaps and active/completed courses. */
export function overallProgress(roadmaps: Roadmap[], courses: Course[]) {
  const parts = [
    ...roadmaps.filter((r) => r.active).map((r) => roadmapProgress(r).percent),
    ...courses.filter((c) => c.status === 'active' || c.status === 'completed').map((c) => courseProgress(c).percent),
  ];
  return parts.length ? Math.round(sum(parts) / parts.length) : 0;
}

export function sessionsInRange(sessions: StudySession[], from: string, to: string) {
  return sessions.filter((s) => {
    const k = dayKey(s.start);
    return k >= from && k <= to;
  });
}

export function minutesInRange(sessions: StudySession[], from: string, to: string) {
  return sum(sessionsInRange(sessions, from, to).map((s) => s.minutes));
}

export function weekMinutes(sessions: StudySession[], today: string) {
  const start = weekStartKey(today);
  return minutesInRange(sessions, start, addDaysKey(start, 6));
}

export function dailySeries(sessions: StudySession[], from: string, to: string) {
  const map = new Map<string, number>();
  for (const s of sessions) {
    const k = dayKey(s.start);
    if (k >= from && k <= to) map.set(k, (map.get(k) ?? 0) + s.minutes);
  }
  return rangeKeys(from, to).map((date) => ({ date, minutes: map.get(date) ?? 0 }));
}

export function weeklySeries(sessions: StudySession[], today: string, weeks = 8) {
  const thisWeek = weekStartKey(today);
  return Array.from({ length: weeks }, (_, i) => {
    const start = addDaysKey(thisWeek, -7 * (weeks - 1 - i));
    return { week: start, minutes: minutesInRange(sessions, start, addDaysKey(start, 6)) };
  });
}

export function monthlySeries(sessions: StudySession[], today: string, months = 6) {
  const [y, m] = today.split('-').map(Number);
  return Array.from({ length: months }, (_, i) => {
    const d = new Date(y, m - 1 - (months - 1 - i), 1);
    const key = dayKey(d).slice(0, 7);
    return { month: key, minutes: sum(sessions.filter((s) => dayKey(s.start).startsWith(key)).map((s) => s.minutes)) };
  });
}

/** Resolve the skill a session belongs to (explicit → topic → course → type). */
export function sessionSkill(s: StudySession, roadmaps: Roadmap[], courses: Course[]) {
  if (s.skill) return s.skill;
  if (s.topicId) {
    const hit = findTopic(roadmaps, s.topicId);
    if (hit) return hit.topic.skill ?? hit.roadmap.title;
  }
  if (s.courseId) {
    const c = courses.find((c) => c.id === s.courseId);
    if (c) return c.skill ?? c.title;
  }
  return 'General';
}

export function minutesBySkill(sessions: StudySession[], roadmaps: Roadmap[], courses: Course[]) {
  const map = new Map<string, number>();
  for (const s of sessions) {
    const k = sessionSkill(s, roadmaps, courses);
    map.set(k, (map.get(k) ?? 0) + s.minutes);
  }
  return Array.from(map, ([skill, minutes]) => ({ skill, minutes })).sort((a, b) => b.minutes - a.minutes);
}

export function minutesByCourse(sessions: StudySession[], courses: Course[]) {
  return courses
    .map((c) => ({ course: c, minutes: sum(sessions.filter((s) => s.courseId === c.id).map((s) => s.minutes)) }))
    .filter((x) => x.minutes > 0)
    .sort((a, b) => b.minutes - a.minutes);
}

/** Focus score: share of planned minutes (past/present) that were completed. */
export function focusScore(plan: PlanItem[], from: string, to: string) {
  const items = plan.filter((p) => p.date >= from && p.date <= to);
  const planned = sum(items.map((p) => p.minutes));
  const done = sum(items.filter((p) => p.done).map((p) => p.minutes));
  return { planned, done, percent: pct(done, planned) };
}

export const dayParts = [
  { id: 'early', label: 'Early morning', from: 5, to: 9 },
  { id: 'morning', label: 'Morning', from: 9, to: 12 },
  { id: 'afternoon', label: 'Afternoon', from: 12, to: 17 },
  { id: 'evening', label: 'Evening', from: 17, to: 21 },
  { id: 'night', label: 'Night', from: 21, to: 29 },
] as const;

export function minutesByHour(sessions: StudySession[]) {
  const hours = Array.from({ length: 24 }, (_, h) => ({ hour: h, minutes: 0, count: 0, focus: 0, focusCount: 0 }));
  for (const s of sessions) {
    const h = new Date(s.start).getHours();
    hours[h].minutes += s.minutes;
    hours[h].count += 1;
    if (s.focusRating) {
      hours[h].focus += s.focusRating;
      hours[h].focusCount += 1;
    }
  }
  return hours;
}

export function bestTimeOfDay(sessions: StudySession[]) {
  const hours = minutesByHour(sessions);
  const parts = dayParts.map((p) => {
    const hs = hours.filter((h) => (h.hour >= p.from && h.hour < p.to) || (p.to > 24 && h.hour < p.to - 24));
    const focusCount = sum(hs.map((h) => h.focusCount));
    return {
      ...p,
      minutes: sum(hs.map((h) => h.minutes)),
      avgFocus: focusCount ? sum(hs.map((h) => h.focus)) / focusCount : 0,
    };
  });
  const best = [...parts].sort((a, b) => b.minutes - a.minutes)[0];
  return { parts, best: best && best.minutes > 0 ? best : undefined };
}

export function averageSessionLength(sessions: StudySession[]) {
  return sessions.length ? Math.round(sum(sessions.map((s) => s.minutes)) / sessions.length) : 0;
}

/** Year heatmap: last `days` days with intensity level 0–4. */
export function heatmap(sessions: StudySession[], today: string, days = 365) {
  const series = dailySeries(sessions, addDaysKey(today, -(days - 1)), today);
  const max = Math.max(1, ...series.map((d) => d.minutes));
  return series.map((d) => ({
    ...d,
    level: d.minutes === 0 ? 0 : Math.min(4, Math.ceil((d.minutes / max) * 4)),
  }));
}

export function weekdayDistribution(sessions: StudySession[]) {
  const days = Array.from({ length: 7 }, (_, i) => ({ weekday: i, minutes: 0 }));
  for (const s of sessions) days[new Date(s.start).getDay()].minutes += s.minutes;
  return days;
}
