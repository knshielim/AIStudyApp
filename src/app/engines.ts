import { useEffect, useRef } from 'react';
import { chime } from '@/features/focus/chime';
import { fmtClock, remainingMs, useTimer } from '@/features/focus/timerStore';
import { useGamification } from '@/hooks/useData';
import { celebrate } from '@/lib/celebrate';
import { toast } from '@/components/ui/toast';
import { useStore } from '@/store';

/** Drives the focus timer globally so it keeps running across pages; updates the tab title. */
export function useTimerEngine() {
  useEffect(() => {
    const baseTitle = 'Cairn — Learning Roadmap & Study Planner';
    const tick = () => {
      const t = useTimer.getState();
      if (t.status === 'running') {
        const ms = remainingMs(t);
        document.title = `${fmtClock(ms)} · ${t.mode === 'work' ? 'Focus' : 'Break'} — Cairn`;
        if (ms <= 0) completePhase();
      } else if (t.status === 'paused') {
        document.title = `⏸ ${fmtClock(t.remaining)} — Cairn`;
      } else if (document.title !== baseTitle) {
        document.title = baseTitle;
      }
    };
    tick();
    const h = setInterval(tick, 1000);
    return () => clearInterval(h);
  }, []);
}

export function completePhase() {
  const t = useTimer.getState();
  const store = useStore.getState();
  const p = store.profile.pomodoro;
  if (p.sound) {
    try {
      chime();
    } catch {
      /* audio unavailable */
    }
  }
  if (t.mode === 'work') {
    const minutes = Math.max(1, Math.round(t.total / 60000));
    const link = t.link;
    const session = store.logSession({
      minutes,
      type: link?.type ?? 'learn',
      source: 'timer',
      title: link?.title ?? 'Focus session',
      topicId: link?.topicId,
      roadmapId: link?.roadmapId,
      courseId: link?.courseId,
      lessonId: link?.lessonId,
      skill: link?.skill,
    });
    if (link?.planItemId) {
      const item = store.plan.find((x) => x.id === link.planItemId);
      if (item && !item.done) store.update('plan', item.id, { done: true, sessionId: session.id });
    }
    const nextCycle = t.cycle + 1;
    const isLong = nextCycle % p.longEvery === 0;
    t.finishPhase(isLong ? 'long' : 'short', isLong ? p.long : p.short, true);
    toast({ tone: 'celebrate', title: `Focus session complete — ${minutes} min logged`, description: 'A new sprout appeared in your focus garden. Take a breather!' });
    if (p.autoStartBreaks) useTimer.getState().start(isLong ? p.long : p.short);
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && store.profile.notifications && document.hidden)
      new Notification('Focus session complete', { body: `${minutes} minutes logged. Time for a break.`, icon: './pwa-192.png' });
  } else {
    t.finishPhase('work', p.work, false);
    toast({ tone: 'info', title: 'Break’s over', description: 'Ready for another focused round?' });
  }
}

/** Unlocks newly earned badges with a celebratory toast (silently on first load). */
export function useBadgeWatcher() {
  const { badges, level } = useGamification();
  const stored = useStore((s) => s.badges);
  const hydrated = useStore((s) => s.hydrated);
  const lastLevel = useRef<number | null>(null);
  useEffect(() => {
    if (!hydrated) return;
    const fresh = badges.filter((b) => b.unlocked && !stored[b.def.id]);
    if (!fresh.length) return;
    const silent = Object.keys(stored).length === 0 || fresh.length > 3;
    useStore.getState().unlockBadges(fresh.map((b) => b.def.id));
    if (!silent) {
      fresh.forEach((b) => toast({ tone: 'celebrate', title: `Badge unlocked: ${b.def.title}`, description: b.def.description, duration: 6000 }));
      celebrate('small');
    }
  }, [badges, stored, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    if (lastLevel.current !== null && level.level > lastLevel.current) {
      toast({ tone: 'celebrate', title: `Level up! You reached level ${level.level}`, description: 'Every stone counts. Keep stacking.', duration: 7000 });
      celebrate('big');
    }
    lastLevel.current = level.level;
  }, [level.level, hydrated]);
}

/** Spend freeze tokens automatically to protect a streak after a missed day. */
export function useStreakGuard() {
  const hydrated = useStore((s) => s.hydrated);
  useEffect(() => {
    if (!hydrated) return;
    const days = useStore.getState().applyFreezes();
    if (days.length)
      toast({ tone: 'info', title: `Streak protected with ${days.length} freeze token${days.length > 1 ? 's' : ''} 🧊`, description: 'Life happens. Your streak is safe — study today to keep it going.', duration: 7000 });
  }, [hydrated]);
}
