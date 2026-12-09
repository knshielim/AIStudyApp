import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { computeStats, computeXp, evaluateBadges, levelForXp, levelTitle } from '@/lib/gamification';
import { computeStreak, minutesByDay } from '@/lib/streak';
import { pickData, useStore } from '@/store';
import { useToday } from './useToday';

/** The persisted data object (memoised by reference of each collection). */
export function useAppData() {
  return useStore(useShallow((s) => pickData(s)));
}

export function useStreak() {
  const today = useToday();
  const sessions = useStore((s) => s.sessions);
  const minDay = useStore((s) => s.profile.minDayMinutes);
  const frozen = useStore((s) => s.frozenDays);
  return useMemo(() => computeStreak(minutesByDay(sessions), { today, minMinutes: minDay, frozenDays: frozen }), [sessions, minDay, frozen, today]);
}

export function useGamification() {
  const data = useAppData();
  const today = useToday();
  return useMemo(() => {
    const stats = computeStats(data, today);
    const badges = evaluateBadges(stats);
    const unlocked = badges.filter((b) => b.unlocked).length;
    const xp = computeXp(stats, unlocked);
    const level = levelForXp(xp);
    return { stats, badges, unlocked, xp, level, title: levelTitle(level.level) };
  }, [data, today]);
}
