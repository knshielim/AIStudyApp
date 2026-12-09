import { addDaysKey, dayKey, diffDays } from './date';
import { findTopic } from './roadmap';
import type { AppData, Goal } from './schema';
import { clamp, sum } from './utils';

export type GoalStatus = 'completed' | 'on_track' | 'behind' | 'overdue';

export interface GoalProgress {
  current: number;
  target: number;
  percent: number;
  /** % of time elapsed between creation and deadline. */
  expected: number;
  status: GoalStatus;
  daysLeft: number;
  /** Extra hours/week needed to finish on time (hours metric) or units per week. */
  perWeekNeeded: number;
  unit: string;
}

type Ctx = Pick<AppData, 'roadmaps' | 'courses' | 'sessions'>;

export function goalCurrent(goal: Goal, data: Ctx): number {
  const { roadmapId, stageIds, courseIds } = goal.links ?? {};
  const roadmap = roadmapId ? data.roadmaps.find((r) => r.id === roadmapId) : undefined;
  const stages = roadmap ? roadmap.stages.filter((s) => !stageIds?.length || stageIds.includes(s.id)) : [];
  switch (goal.metric) {
    case 'hours': {
      const since = dayKey(goal.createdAt);
      const sessions = data.sessions.filter((s) => {
        if (dayKey(s.start) < since) return false;
        if (!roadmapId && !courseIds?.length) return true;
        if (courseIds?.length && s.courseId && courseIds.includes(s.courseId)) return true;
        if (roadmapId) {
          if (s.roadmapId === roadmapId) return true;
          if (s.topicId) {
            const hit = findTopic(data.roadmaps, s.topicId);
            if (hit?.roadmap.id === roadmapId && (!stageIds?.length || stageIds.includes(hit.stage.id))) return true;
          }
        }
        return false;
      });
      return Math.round((sum(sessions.map((s) => s.minutes)) / 60) * 10) / 10;
    }
    case 'topics':
      return sum(stages.map((s) => s.topics.filter((t) => t.status === 'done').length));
    case 'stages':
      return stages.filter((s) => s.topics.length && s.topics.every((t) => t.status === 'done')).length;
    case 'lessons': {
      const courses = data.courses.filter((c) => courseIds?.includes(c.id));
      return sum(courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.filter((l) => l.done).length)));
    }
  }
}

export const metricUnit: Record<Goal['metric'], string> = {
  hours: 'h',
  topics: 'topics',
  lessons: 'lessons',
  stages: 'stages',
};

export function goalProgress(goal: Goal, data: Ctx, today: string): GoalProgress {
  const current = goalCurrent(goal, data);
  const percent = Math.round(clamp((current / goal.target) * 100));
  const start = dayKey(goal.createdAt);
  const span = Math.max(1, diffDays(goal.deadline, start));
  const elapsed = clamp(diffDays(today, start), 0, span);
  const expected = Math.round((elapsed / span) * 100);
  const daysLeft = diffDays(goal.deadline, today);
  const remaining = Math.max(0, goal.target - current);
  const weeksLeft = Math.max(1 / 7, daysLeft / 7);
  let status: GoalStatus;
  if (goal.completedAt || percent >= 100) status = 'completed';
  else if (daysLeft < 0) status = 'overdue';
  else if (percent + 10 >= expected) status = 'on_track';
  else status = 'behind';
  return {
    current,
    target: goal.target,
    percent,
    expected,
    status,
    daysLeft,
    perWeekNeeded: Math.round((remaining / weeksLeft) * 10) / 10,
    unit: metricUnit[goal.metric],
  };
}

export function defaultDeadline(today: string, weeks = 6) {
  return addDaysKey(today, weeks * 7);
}
