import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { SessionType } from '@/lib/schema';

export type TimerMode = 'work' | 'short' | 'long';
export type TimerStatus = 'idle' | 'running' | 'paused';

export interface TimerLink {
  title: string;
  type: SessionType;
  topicId?: string;
  roadmapId?: string;
  courseId?: string;
  lessonId?: string;
  planItemId?: string;
  skill?: string;
}

interface TimerState {
  mode: TimerMode;
  status: TimerStatus;
  /** epoch ms when the running phase ends */
  endsAt: number | null;
  /** ms remaining while paused/idle */
  remaining: number;
  /** total ms of the current phase (for progress) */
  total: number;
  /** completed work sessions in this cycle */
  cycle: number;
  link?: TimerLink;
  start: (durationMin: number, mode?: TimerMode, link?: TimerLink) => void;
  pause: () => void;
  resume: () => void;
  reset: (durationMin: number) => void;
  setLink: (link?: TimerLink) => void;
  finishPhase: (next: TimerMode, nextDurationMin: number, completedWork: boolean) => void;
}

export const useTimer = create<TimerState>()(
  persist(
    (set, get) => ({
      mode: 'work',
      status: 'idle',
      endsAt: null,
      remaining: 25 * 60000,
      total: 25 * 60000,
      cycle: 0,
      link: undefined,
      start: (durationMin, mode = get().mode, link = get().link) => {
        const ms = durationMin * 60000;
        set({ mode, status: 'running', endsAt: Date.now() + ms, remaining: ms, total: ms, link });
      },
      pause: () => {
        const { endsAt } = get();
        if (!endsAt) return;
        set({ status: 'paused', remaining: Math.max(0, endsAt - Date.now()), endsAt: null });
      },
      resume: () => set((s) => ({ status: 'running', endsAt: Date.now() + s.remaining })),
      reset: (durationMin) => set({ status: 'idle', endsAt: null, remaining: durationMin * 60000, total: durationMin * 60000 }),
      setLink: (link) => set({ link }),
      finishPhase: (next, nextDurationMin, completedWork) =>
        set((s) => ({
          mode: next,
          status: 'idle',
          endsAt: null,
          remaining: nextDurationMin * 60000,
          total: nextDurationMin * 60000,
          cycle: completedWork ? s.cycle + 1 : s.cycle,
        })),
    }),
    { name: 'cairn:timer', storage: createJSONStorage(() => localStorage) },
  ),
);

export function remainingMs(s: Pick<TimerState, 'status' | 'endsAt' | 'remaining'>, now = Date.now()) {
  return s.status === 'running' && s.endsAt ? Math.max(0, s.endsAt - now) : s.remaining;
}

export function fmtClock(ms: number) {
  const total = Math.ceil(ms / 1000);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
