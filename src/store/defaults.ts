import type { AppData, Profile } from '@/lib/schema';

export function defaultProfile(now = new Date()): Profile {
  return {
    name: '',
    avatar: '🦉',
    role: 'Software Engineering student',
    weeklyHourGoal: 8,
    studyDays: [1, 2, 3, 4, 5, 6],
    studyWindows: [{ start: '19:00', end: '22:00' }],
    dailyCapMinutes: 120,
    minDayMinutes: 10,
    pomodoro: { work: 25, short: 5, long: 15, longEvery: 4, autoStartBreaks: false, sound: true },
    freezeTokens: 2,
    theme: 'system',
    accent: 'indigo',
    notifications: false,
    intensity: 'balanced',
    onboarded: false,
    createdAt: now.toISOString(),
  };
}

export function emptyData(now = new Date()): AppData {
  return {
    profile: defaultProfile(now),
    roadmaps: [],
    courses: [],
    sessions: [],
    plan: [],
    events: [],
    goals: [],
    decks: [],
    cards: [],
    reviews: [],
    notes: [],
    projects: [],
    journal: [],
    weeklyReviews: [],
    frozenDays: [],
    badges: {},
    isDemo: false,
  };
}
