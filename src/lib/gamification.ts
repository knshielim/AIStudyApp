import { dayKey } from './date';
import { goalProgress } from './goals';
import { courseProgress } from './progress';
import { roadmapProgress } from './roadmap';
import type { AppData } from './schema';
import { computeStreak, minutesByDay } from './streak';
import { sum } from './utils';

export interface Stats {
  totalMinutes: number;
  sessions: number;
  timerSessions: number;
  longestStreak: number;
  currentStreak: number;
  topicsDone: number;
  stagesDone: number;
  roadmapsDone: number;
  lessonsDone: number;
  coursesDone: number;
  reviews: number;
  cards: number;
  notes: number;
  goalsDone: number;
  projectsShipped: number;
  journal: number;
  weeklyReviews: number;
  nightOwl: number;
  earlyBird: number;
  maxDayMinutes: number;
  weekendDays: number;
  frozenDays: number;
  planItemsDone: number;
  activeDays: number;
}

export function computeStats(data: AppData, today: string): Stats {
  const byDay = minutesByDay(data.sessions);
  const streak = computeStreak(byDay, { today, minMinutes: data.profile.minDayMinutes, frozenDays: data.frozenDays });
  const roadmaps = data.roadmaps.map(roadmapProgress);
  const hours = data.sessions.map((s) => new Date(s.start).getHours());
  return {
    totalMinutes: sum(data.sessions.map((s) => s.minutes)),
    sessions: data.sessions.length,
    timerSessions: data.sessions.filter((s) => s.source === 'timer').length,
    longestStreak: streak.longest,
    currentStreak: streak.current,
    topicsDone: sum(roadmaps.map((r) => r.topicsDone)),
    stagesDone: sum(roadmaps.map((r) => r.stagesDone)),
    roadmapsDone: roadmaps.filter((r) => r.topicsTotal > 0 && r.topicsDone === r.topicsTotal).length,
    lessonsDone: sum(data.courses.map((c) => courseProgress(c).done)),
    coursesDone: data.courses.filter((c) => c.status === 'completed' || courseProgress(c).percent === 100).length,
    reviews: data.reviews.length,
    cards: data.cards.length,
    notes: data.notes.length,
    goalsDone: data.goals.filter((g) => goalProgress(g, data, today).status === 'completed').length,
    projectsShipped: data.projects.filter((p) => p.status === 'shipped').length,
    journal: data.journal.length,
    weeklyReviews: data.weeklyReviews.length,
    nightOwl: hours.filter((h) => h >= 22 || h < 4).length,
    earlyBird: hours.filter((h) => h >= 4 && h < 7).length,
    maxDayMinutes: Math.max(0, ...byDay.values()),
    weekendDays: Array.from(byDay.keys()).filter((k) => [0, 6].includes(new Date(k + 'T12:00').getDay())).length,
    frozenDays: data.frozenDays.length,
    planItemsDone: data.plan.filter((p) => p.done).length,
    activeDays: byDay.size,
  };
}

/** XP is derived from real activity so undo/import can never drift it. */
export function computeXp(s: Stats, badgeCount = 0) {
  return Math.round(
    s.totalMinutes +
      s.topicsDone * 40 +
      s.lessonsDone * 10 +
      s.reviews * 2 +
      s.goalsDone * 150 +
      s.projectsShipped * 120 +
      s.journal * 5 +
      s.weeklyReviews * 25 +
      badgeCount * 20,
  );
}

/** Level n starts at 50·n·(n−1) XP: 0, 100, 300, 600, 1000, … */
export function levelForXp(xp: number) {
  let level = 1;
  while (50 * (level + 1) * level <= xp) level++;
  const floor = 50 * level * (level - 1);
  const next = 50 * (level + 1) * level;
  return { level, floor, next, into: xp - floor, span: next - floor, percent: Math.round(((xp - floor) / (next - floor)) * 100) };
}

export const levelTitles = [
  'Pathfinder', 'Trail Starter', 'Stone Stacker', 'Ridge Walker', 'Summit Seeker',
  'Trailblazer', 'Waymaker', 'Peak Bagger', 'Cartographer', 'Mountain Sage',
];
export function levelTitle(level: number) {
  return levelTitles[Math.min(levelTitles.length - 1, Math.floor((level - 1) / 2))];
}

export type BadgeTier = 'bronze' | 'silver' | 'gold';
export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  tier: BadgeTier;
  /** Returns [current, goal] so the UI can show progress toward locked badges. */
  progress: (s: Stats) => [number, number];
}

const b = (id: string, title: string, description: string, icon: string, tier: BadgeTier, progress: BadgeDef['progress']): BadgeDef => ({
  id, title, description, icon, tier, progress,
});

export const badges: BadgeDef[] = [
  b('first-session', 'First Stone', 'Log your very first study session.', 'footprints', 'bronze', (s) => [s.sessions, 1]),
  b('hours-10', 'Ten Hour Trail', 'Study for 10 hours in total.', 'clock', 'bronze', (s) => [s.totalMinutes / 60, 10]),
  b('hours-50', 'Fifty and Climbing', 'Study for 50 hours in total.', 'mountain', 'silver', (s) => [s.totalMinutes / 60, 50]),
  b('hours-100', 'Century Climber', 'Study for 100 hours in total.', 'mountain-snow', 'gold', (s) => [s.totalMinutes / 60, 100]),
  b('streak-3', 'Warming Up', 'Keep a 3-day study streak.', 'flame', 'bronze', (s) => [s.longestStreak, 3]),
  b('streak-7', 'On Fire', 'Keep a 7-day study streak.', 'flame', 'silver', (s) => [s.longestStreak, 7]),
  b('streak-30', 'Unstoppable', 'Keep a 30-day study streak.', 'flame-kindling', 'gold', (s) => [s.longestStreak, 30]),
  b('night-owl', 'Night Owl', 'Complete 5 sessions after 10 PM.', 'moon', 'bronze', (s) => [s.nightOwl, 5]),
  b('early-bird', 'Early Bird', 'Complete 5 sessions before 7 AM.', 'sunrise', 'bronze', (s) => [s.earlyBird, 5]),
  b('deep-work', 'Deep Work', 'Study 2 hours in a single day.', 'brain', 'silver', (s) => [s.maxDayMinutes, 120]),
  b('marathon', 'Marathon Day', 'Study 4 hours in a single day.', 'zap', 'gold', (s) => [s.maxDayMinutes, 240]),
  b('topic-1', 'Checkpoint', 'Complete your first roadmap topic.', 'flag', 'bronze', (s) => [s.topicsDone, 1]),
  b('topic-25', 'Topic Collector', 'Complete 25 roadmap topics.', 'list-checks', 'silver', (s) => [s.topicsDone, 25]),
  b('stage-1', 'Stage Cleared', 'Clear a full roadmap stage.', 'milestone', 'bronze', (s) => [s.stagesDone, 1]),
  b('stage-5', 'Ridge Runner', 'Clear 5 roadmap stages.', 'route', 'silver', (s) => [s.stagesDone, 5]),
  b('roadmap-1', 'Summit!', 'Finish an entire roadmap.', 'trophy', 'gold', (s) => [s.roadmapsDone, 1]),
  b('lessons-20', 'Lesson Learner', 'Finish 20 course lessons.', 'book-open-check', 'bronze', (s) => [s.lessonsDone, 20]),
  b('course-1', 'Graduate', 'Complete a whole course.', 'graduation-cap', 'silver', (s) => [s.coursesDone, 1]),
  b('reviews-100', 'Memory Palace', 'Review 100 flashcards.', 'layers', 'silver', (s) => [s.reviews, 100]),
  b('cards-50', 'Card Shark', 'Create 50 flashcards.', 'gallery-vertical-end', 'bronze', (s) => [s.cards, 50]),
  b('notes-10', 'Scribe', 'Write 10 notes.', 'notebook-pen', 'bronze', (s) => [s.notes, 10]),
  b('goal-1', 'Goal Getter', 'Complete a SMART goal.', 'target', 'silver', (s) => [s.goalsDone, 1]),
  b('ship-1', 'Shipped It', 'Ship a portfolio project.', 'rocket', 'silver', (s) => [s.projectsShipped, 1]),
  b('til-7', 'Today I Learned', 'Write 7 learning-journal entries.', 'pen-line', 'bronze', (s) => [s.journal, 7]),
  b('reflect-3', 'Reflective', 'Complete 3 weekly reviews.', 'sparkles', 'bronze', (s) => [s.weeklyReviews, 3]),
  b('focus-25', 'Focus Gardener', 'Finish 25 focus-timer sessions.', 'sprout', 'silver', (s) => [s.timerSessions, 25]),
  b('weekend', 'Weekend Warrior', 'Study on 8 weekend days.', 'calendar-heart', 'bronze', (s) => [s.weekendDays, 8]),
  b('freeze', 'Ice Ice Baby', 'Save a streak with a freeze token.', 'snowflake', 'bronze', (s) => [s.frozenDays, 1]),
  b('planner', 'Plan Follower', 'Tick off 30 plan items.', 'clipboard-check', 'silver', (s) => [s.planItemsDone, 30]),
  b('days-60', 'Habit Formed', 'Study on 60 different days.', 'calendar-check', 'gold', (s) => [s.activeDays, 60]),
];

export function evaluateBadges(stats: Stats) {
  return badges.map((def) => {
    const [cur, goal] = def.progress(stats);
    return { def, unlocked: cur >= goal, current: Math.min(cur, goal), goal, percent: Math.min(100, Math.round((cur / goal) * 100)) };
  });
}

export function todayIso() {
  return dayKey(new Date());
}
