import { addDaysKey, dayKey, diffDays } from './date';
import type { StudySession } from './schema';

export function minutesByDay(sessions: Pick<StudySession, 'start' | 'minutes'>[]) {
  const map = new Map<string, number>();
  for (const s of sessions) {
    const k = dayKey(s.start);
    map.set(k, (map.get(k) ?? 0) + s.minutes);
  }
  return map;
}

export interface StreakInfo {
  current: number;
  longest: number;
  /** Today hasn't reached the minimum yet but the streak is alive through yesterday. */
  atRisk: boolean;
  todayDone: boolean;
  /** Days that count (studied or frozen), most recent run. */
  activeDays: Set<string>;
}

/**
 * A day "counts" when study minutes ≥ minMinutes ("minimum viable day") or the day
 * was protected with a freeze token. Today never breaks a streak — it can still be saved.
 */
export function computeStreak(
  byDay: Map<string, number>,
  opts: { today: string; minMinutes: number; frozenDays?: string[] },
): StreakInfo {
  const frozen = new Set(opts.frozenDays ?? []);
  const counts = (k: string) => (byDay.get(k) ?? 0) >= opts.minMinutes || frozen.has(k);
  const activeDays = new Set<string>();
  for (const [k] of byDay) if (counts(k)) activeDays.add(k);
  for (const k of frozen) activeDays.add(k);

  const todayDone = (byDay.get(opts.today) ?? 0) >= opts.minMinutes;
  let current = 0;
  let cursor = counts(opts.today) ? opts.today : addDaysKey(opts.today, -1);
  while (counts(cursor)) {
    current++;
    cursor = addDaysKey(cursor, -1);
  }

  // Longest run across history.
  const sorted = Array.from(activeDays).sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const k of sorted) {
    if (diffDays(k, opts.today) > 0) continue;
    run = prev && diffDays(k, prev) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  return { current, longest: Math.max(longest, current), atRisk: current > 0 && !todayDone, todayDone, activeDays };
}

/**
 * Decide which missed days can be protected by freeze tokens: walks back from yesterday
 * over gaps of missed days (max = tokens) that sit directly behind an active day.
 */
export function freezeCandidates(
  byDay: Map<string, number>,
  opts: { today: string; minMinutes: number; frozenDays: string[]; tokens: number },
): string[] {
  if (opts.tokens <= 0) return [];
  const frozen = new Set(opts.frozenDays);
  const counts = (k: string) => (byDay.get(k) ?? 0) >= opts.minMinutes || frozen.has(k);
  const gap: string[] = [];
  let cursor = addDaysKey(opts.today, -1);
  while (!counts(cursor) && gap.length <= opts.tokens) {
    gap.push(cursor);
    cursor = addDaysKey(cursor, -1);
  }
  // Only worth freezing when the gap is bridgeable and something precedes it.
  if (gap.length === 0 || gap.length > opts.tokens || !counts(cursor)) return [];
  return gap;
}

export function dayKeyFrom(date: Date) {
  return dayKey(date);
}
