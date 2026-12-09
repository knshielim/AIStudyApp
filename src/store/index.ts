import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { dayKey, todayKey } from '@/lib/date';
import { uid } from '@/lib/id';
import { findTopic } from '@/lib/roadmap';
import { SCHEMA_VERSION, type AppData, type Card, type Profile, type Roadmap, type StudySession, type TopicStatus } from '@/lib/schema';
import { reviewCard as sm2, type Rating } from '@/lib/sm2';
import { idbStorage, migrate, repairData, STORAGE_KEY } from '@/lib/storage';
import { freezeCandidates, minutesByDay } from '@/lib/streak';
import { emptyData } from './defaults';

/** Collections whose items have an `id` and can use the generic CRUD actions. */
export type CollectionKey =
  | 'roadmaps' | 'courses' | 'sessions' | 'plan' | 'events' | 'goals' | 'decks'
  | 'cards' | 'reviews' | 'notes' | 'projects' | 'journal' | 'weeklyReviews';
type Item<K extends CollectionKey> = AppData[K][number];

export interface SessionInput extends Omit<StudySession, 'id' | 'start' | 'end'> {
  start?: string;
}

interface Actions {
  hydrated: boolean;
  storageIssues: string[];
  setHydrated: () => void;

  // generic collection CRUD
  add: <K extends CollectionKey>(key: K, item: Item<K>) => void;
  addMany: <K extends CollectionKey>(key: K, items: Item<K>[]) => void;
  update: <K extends CollectionKey>(key: K, id: string, patch: Partial<Item<K>>) => void;
  remove: <K extends CollectionKey>(key: K, id: string) => void;

  // whole-data operations
  replaceData: (data: AppData) => void;
  patchData: (patch: Partial<AppData>) => void;
  resetAll: () => void;

  updateProfile: (patch: Partial<Profile>) => void;

  // domain actions
  setTopicStatus: (topicId: string, status: TopicStatus) => void;
  updateRoadmap: (id: string, fn: (r: Roadmap) => Roadmap) => void;
  toggleLesson: (courseId: string, lessonId: string) => void;
  logSession: (input: SessionInput) => StudySession;
  togglePlanItem: (id: string) => void;
  reviewCard: (cardId: string, rating: Rating) => void;
  deleteDeck: (deckId: string) => void;
  applyFreezes: (today?: string) => string[];
  unlockBadges: (ids: string[]) => void;
}

export type Store = AppData & Actions;

const dataKeys = Object.keys(emptyData()) as (keyof AppData)[];

/** Extract the persisted data portion of the store. */
export function pickData(s: Store | AppData): AppData {
  const out = {} as Record<string, unknown>;
  for (const k of dataKeys) out[k] = (s as AppData)[k];
  return out as unknown as AppData;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      ...emptyData(),
      hydrated: false,
      storageIssues: [],
      setHydrated: () => set({ hydrated: true }),

      add: (key, item) => set((s) => ({ [key]: [...s[key], item] }) as Partial<Store>),
      addMany: (key, items) => set((s) => ({ [key]: [...s[key], ...items] }) as Partial<Store>),
      update: (key, id, patch) =>
        set((s) => ({ [key]: (s[key] as { id: string }[]).map((x) => (x.id === id ? { ...x, ...patch } : x)) }) as Partial<Store>),
      remove: (key, id) => set((s) => ({ [key]: (s[key] as { id: string }[]).filter((x) => x.id !== id) }) as Partial<Store>),

      replaceData: (data) => set({ ...data }),
      patchData: (patch) => set(patch),
      resetAll: () => set({ ...emptyData() }),

      updateProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),

      setTopicStatus: (topicId, status) =>
        set((s) => ({
          roadmaps: s.roadmaps.map((r) => ({
            ...r,
            stages: r.stages.map((st) => ({
              ...st,
              topics: st.topics.map((t) =>
                t.id === topicId
                  ? { ...t, status, completedAt: status === 'done' ? new Date().toISOString() : undefined }
                  : t,
              ),
            })),
          })),
        })),

      updateRoadmap: (id, fn) => set((s) => ({ roadmaps: s.roadmaps.map((r) => (r.id === id ? fn(r) : r)) })),

      toggleLesson: (courseId, lessonId) =>
        set((s) => ({
          courses: s.courses.map((c) => {
            if (c.id !== courseId) return c;
            const modules = c.modules.map((m) => ({
              ...m,
              lessons: m.lessons.map((l) =>
                l.id === lessonId ? { ...l, done: !l.done, doneAt: !l.done ? new Date().toISOString() : undefined } : l,
              ),
            }));
            const all = modules.flatMap((m) => m.lessons);
            const complete = all.length > 0 && all.every((l) => l.done);
            const status = complete ? 'completed' : c.status === 'completed' ? 'active' : c.status === 'planned' ? 'active' : c.status;
            return { ...c, modules, status };
          }),
        })),

      logSession: (input) => {
        const end = input.start ? new Date(new Date(input.start).getTime() + input.minutes * 60000) : new Date();
        const start = input.start ?? new Date(end.getTime() - input.minutes * 60000).toISOString();
        const session: StudySession = { ...input, id: uid('ses'), start, end: end.toISOString() };
        set((s) => ({ sessions: [...s.sessions, session] }));
        // Starting to study a topic moves it into progress.
        if (session.topicId) {
          const hit = findTopic(get().roadmaps, session.topicId);
          if (hit && hit.topic.status === 'todo') get().setTopicStatus(session.topicId, 'in_progress');
        }
        return session;
      },

      togglePlanItem: (id) => {
        const item = get().plan.find((p) => p.id === id);
        if (!item) return;
        if (!item.done) {
          const now = new Date();
          const startTime = item.date === dayKey(now) || !item.start
            ? undefined
            : new Date(`${item.date}T${item.start}:00`).toISOString();
          const session = get().logSession({
            minutes: item.minutes,
            start: startTime,
            type: item.type,
            source: 'plan',
            title: item.title,
            roadmapId: item.roadmapId,
            topicId: item.topicId,
            courseId: item.courseId,
            lessonId: item.lessonId,
            skill: item.skill,
          });
          set((s) => ({ plan: s.plan.map((p) => (p.id === id ? { ...p, done: true, sessionId: session.id } : p)) }));
          if (item.courseId && item.lessonId) {
            const lesson = get().courses.find((c) => c.id === item.courseId)?.modules.flatMap((m) => m.lessons).find((l) => l.id === item.lessonId);
            if (lesson && !lesson.done) get().toggleLesson(item.courseId, item.lessonId);
          }
        } else {
          set((s) => ({
            plan: s.plan.map((p) => (p.id === id ? { ...p, done: false, sessionId: undefined } : p)),
            sessions: item.sessionId ? s.sessions.filter((x) => x.id !== item.sessionId) : s.sessions,
          }));
        }
      },

      reviewCard: (cardId, rating) => {
        const today = todayKey();
        set((s) => ({
          cards: s.cards.map((c): Card => (c.id === cardId ? { ...sm2(c, rating, today), lastReviewed: new Date().toISOString() } : c)),
          reviews: [...s.reviews, { id: uid('rev'), cardId, at: new Date().toISOString(), rating }],
        }));
      },

      deleteDeck: (deckId) =>
        set((s) => ({ decks: s.decks.filter((d) => d.id !== deckId), cards: s.cards.filter((c) => c.deckId !== deckId) })),

      applyFreezes: (today = todayKey()) => {
        const s = get();
        const days = freezeCandidates(minutesByDay(s.sessions), {
          today,
          minMinutes: s.profile.minDayMinutes,
          frozenDays: s.frozenDays,
          tokens: s.profile.freezeTokens,
        });
        if (days.length) {
          set({
            frozenDays: [...s.frozenDays, ...days],
            profile: { ...s.profile, freezeTokens: s.profile.freezeTokens - days.length },
          });
        }
        return days;
      },

      unlockBadges: (ids) =>
        set((s) => {
          const now = new Date().toISOString();
          const badges = { ...s.badges };
          for (const id of ids) badges[id] ??= now;
          return { badges };
        }),
    }),
    {
      name: STORAGE_KEY,
      version: SCHEMA_VERSION,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => pickData(s),
      migrate: (persisted, version) => migrate(persisted, version) as unknown as Store,
      merge: (persisted, current) => {
        if (!persisted) return current;
        const { data, issues } = repairData(persisted, emptyData());
        return { ...current, ...data, storageIssues: issues };
      },
      onRehydrateStorage: () => (state) => {
        // Called after hydration (or failure) — the UI waits for this flag.
        (state ?? useStore.getState()).setHydrated();
      },
    },
  ),
);

/** Snapshot the current data (for undo). */
export function snapshot(): AppData {
  return pickData(useStore.getState());
}

/** Restore only the collections that changed since the snapshot. */
export function restoreChanged(before: AppData) {
  const now = snapshot();
  const patch: Partial<AppData> = {};
  for (const k of dataKeys) if (now[k] !== before[k]) (patch as Record<string, unknown>)[k] = before[k];
  useStore.getState().patchData(patch);
}

export const useHydrated = () => useStore((s) => s.hydrated);
