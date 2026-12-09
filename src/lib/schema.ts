import { z } from 'zod';

/**
 * Single source of truth for Cairn's data model.
 * Types are inferred from these zod schemas so that imports can be validated
 * with exactly the same rules the app is compiled against.
 */

export const SCHEMA_VERSION = 1;

const id = z.string().min(1);
/** yyyy-MM-dd */
export const dateKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
/** HH:mm */
export const timeKey = z.string().regex(/^\d{2}:\d{2}$/);
const iso = z.string().min(10);

export const resourceTypes = ['docs', 'article', 'video', 'course', 'interactive', 'book'] as const;
export const ResourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().url(),
  type: z.enum(resourceTypes).default('docs'),
});

export const topicStatuses = ['todo', 'in_progress', 'done'] as const;
export const TopicSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().optional(),
  estMinutes: z.number().int().min(5).max(6000),
  resources: z.array(ResourceSchema).default([]),
  practice: z.string().optional(),
  skill: z.string().optional(),
  status: z.enum(topicStatuses).default('todo'),
  completedAt: iso.optional(),
});

export const StageSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().optional(),
  order: z.number().int(),
  prerequisites: z.array(z.string()).default([]),
  /** % of each prerequisite stage that must be complete before this stage unlocks (0–100). */
  unlockThreshold: z.number().min(0).max(100).default(100),
  topics: z.array(TopicSchema),
});

export const RoadmapSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().default(''),
  icon: z.string().default('map'),
  color: z.string().default('#5046e5'),
  source: z.enum(['bundled', 'custom']).default('custom'),
  category: z.string().optional(),
  active: z.boolean().default(true),
  stages: z.array(StageSchema),
  createdAt: iso.optional(),
});

export const LessonSchema = z.object({
  id,
  title: z.string().min(1),
  minutes: z.number().int().min(0).max(1200),
  done: z.boolean().default(false),
  doneAt: iso.optional(),
});
export const ModuleSchema = z.object({ id, title: z.string().min(1), lessons: z.array(LessonSchema) });
export const courseStatuses = ['planned', 'active', 'paused', 'completed'] as const;
export const CourseSchema = z.object({
  id,
  title: z.string().min(1),
  provider: z.string().default(''),
  url: z.string().optional(),
  color: z.string().default('#5046e5'),
  icon: z.string().default('book'),
  skill: z.string().optional(),
  status: z.enum(courseStatuses).default('active'),
  modules: z.array(ModuleSchema),
  rating: z.number().min(0).max(5).optional(),
  notes: z.string().optional(),
  deadline: dateKey.optional(),
  createdAt: iso,
});

export const sessionTypes = ['learn', 'practice', 'review', 'project'] as const;
export const StudySessionSchema = z.object({
  id,
  start: iso,
  end: iso,
  minutes: z.number().min(0).max(24 * 60),
  roadmapId: z.string().optional(),
  topicId: z.string().optional(),
  courseId: z.string().optional(),
  lessonId: z.string().optional(),
  skill: z.string().optional(),
  title: z.string().optional(),
  type: z.enum(sessionTypes),
  source: z.enum(['timer', 'manual', 'plan']),
  focusRating: z.number().min(1).max(5).optional(),
});

export const PlanItemSchema = z.object({
  id,
  date: dateKey,
  start: timeKey.optional(),
  minutes: z.number().int().min(5).max(600),
  title: z.string().min(1),
  type: z.enum(sessionTypes),
  roadmapId: z.string().optional(),
  topicId: z.string().optional(),
  courseId: z.string().optional(),
  lessonId: z.string().optional(),
  deckId: z.string().optional(),
  skill: z.string().optional(),
  reason: z.string().optional(),
  done: z.boolean().default(false),
  sessionId: z.string().optional(),
});

export const EventSchema = z.object({
  id,
  title: z.string().min(1),
  kind: z.enum(['study', 'deadline', 'exam']),
  date: dateKey,
  start: timeKey.optional(),
  end: timeKey.optional(),
  color: z.string().optional(),
  /** Weekly recurrence on the given weekdays (0 = Sunday). */
  repeatWeekdays: z.array(z.number().int().min(0).max(6)).optional(),
  until: dateKey.optional(),
  notes: z.string().optional(),
});

export const goalMetrics = ['hours', 'topics', 'lessons', 'stages'] as const;
export const GoalSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().optional(),
  metric: z.enum(goalMetrics),
  target: z.number().positive(),
  deadline: dateKey,
  weeklyHours: z.number().min(0).max(80).default(5),
  links: z
    .object({
      roadmapId: z.string().optional(),
      stageIds: z.array(z.string()).optional(),
      courseIds: z.array(z.string()).optional(),
    })
    .default({}),
  createdAt: iso,
  completedAt: iso.optional(),
});

export const DeckSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().optional(),
  topicId: z.string().optional(),
  color: z.string().default('#5046e5'),
  createdAt: iso,
});
export const CardSchema = z.object({
  id,
  deckId: z.string(),
  front: z.string().min(1),
  back: z.string().min(1),
  ease: z.number().min(1.3).default(2.5),
  interval: z.number().min(0).default(0),
  reps: z.number().int().min(0).default(0),
  lapses: z.number().int().min(0).default(0),
  due: dateKey,
  createdAt: iso,
  lastReviewed: iso.optional(),
});
export const ReviewLogSchema = z.object({ id, cardId: z.string(), at: iso, rating: z.number().int().min(1).max(4) });

export const NoteSchema = z.object({
  id,
  title: z.string().min(1),
  content: z.string().default(''),
  tags: z.array(z.string()).default([]),
  links: z.object({ topicId: z.string().optional(), courseId: z.string().optional() }).default({}),
  pinned: z.boolean().optional(),
  createdAt: iso,
  updatedAt: iso,
});

export const ProjectSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().default(''),
  roadmapId: z.string().optional(),
  stageId: z.string().optional(),
  status: z.enum(['idea', 'building', 'shipped']),
  repoUrl: z.string().optional(),
  demoUrl: z.string().optional(),
  tech: z.array(z.string()).default([]),
  checklist: z.array(z.object({ id, text: z.string(), done: z.boolean() })).default([]),
  createdAt: iso,
  shippedAt: iso.optional(),
});

export const JournalSchema = z.object({ id, date: dateKey, text: z.string().min(1), tags: z.array(z.string()).default([]), createdAt: iso });

export const WeeklyReviewSchema = z.object({
  id,
  weekStart: dateKey,
  learned: z.string().default(''),
  blockers: z.string().default(''),
  nextFocus: z.string().default(''),
  focusSkill: z.string().optional(),
  mood: z.number().int().min(1).max(5).default(3),
  createdAt: iso,
});

export const WindowSchema = z.object({ start: timeKey, end: timeKey });
export const ProfileSchema = z.object({
  name: z.string().default(''),
  avatar: z.string().default('🦉'),
  role: z.string().default('Software Engineering student'),
  weeklyHourGoal: z.number().min(1).max(80).default(8),
  studyDays: z.array(z.number().int().min(0).max(6)).default([1, 2, 3, 4, 5, 6]),
  studyWindows: z.array(WindowSchema).default([{ start: '19:00', end: '22:00' }]),
  dailyCapMinutes: z.number().int().min(15).max(720).default(120),
  minDayMinutes: z.number().int().min(1).max(120).default(10),
  pomodoro: z
    .object({
      work: z.number().int().min(1).max(120).default(25),
      short: z.number().int().min(1).max(60).default(5),
      long: z.number().int().min(1).max(60).default(15),
      longEvery: z.number().int().min(2).max(8).default(4),
      autoStartBreaks: z.boolean().default(false),
      sound: z.boolean().default(true),
    })
    .default({}),
  freezeTokens: z.number().int().min(0).max(10).default(2),
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  accent: z.enum(['indigo', 'violet', 'ocean', 'teal', 'rose', 'emerald']).default('indigo'),
  notifications: z.boolean().default(false),
  intensity: z.enum(['light', 'balanced', 'intense']).default('balanced'),
  onboarded: z.boolean().default(false),
  createdAt: iso,
});

export const DataSchema = z.object({
  profile: ProfileSchema,
  roadmaps: z.array(RoadmapSchema),
  courses: z.array(CourseSchema),
  sessions: z.array(StudySessionSchema),
  plan: z.array(PlanItemSchema),
  events: z.array(EventSchema),
  goals: z.array(GoalSchema),
  decks: z.array(DeckSchema),
  cards: z.array(CardSchema),
  reviews: z.array(ReviewLogSchema),
  notes: z.array(NoteSchema),
  projects: z.array(ProjectSchema),
  journal: z.array(JournalSchema),
  weeklyReviews: z.array(WeeklyReviewSchema),
  /** Dates (yyyy-MM-dd) protected by a streak freeze token. */
  frozenDays: z.array(dateKey).default([]),
  /** Badge id → ISO date first unlocked. */
  badges: z.record(z.string()).default({}),
  isDemo: z.boolean().default(false),
});

export const ExportSchema = z.object({
  app: z.literal('cairn'),
  version: z.number().int(),
  exportedAt: iso,
  data: DataSchema,
});

export type Resource = z.infer<typeof ResourceSchema>;
export type ResourceType = Resource['type'];
export type Topic = z.infer<typeof TopicSchema>;
export type TopicStatus = Topic['status'];
export type Stage = z.infer<typeof StageSchema>;
export type Roadmap = z.infer<typeof RoadmapSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type CourseModule = z.infer<typeof ModuleSchema>;
export type Course = z.infer<typeof CourseSchema>;
export type CourseStatus = Course['status'];
export type StudySession = z.infer<typeof StudySessionSchema>;
export type SessionType = StudySession['type'];
export type PlanItem = z.infer<typeof PlanItemSchema>;
export type CalendarEvent = z.infer<typeof EventSchema>;
export type Goal = z.infer<typeof GoalSchema>;
export type GoalMetric = Goal['metric'];
export type Deck = z.infer<typeof DeckSchema>;
export type Card = z.infer<typeof CardSchema>;
export type ReviewLog = z.infer<typeof ReviewLogSchema>;
export type Note = z.infer<typeof NoteSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type JournalEntry = z.infer<typeof JournalSchema>;
export type WeeklyReview = z.infer<typeof WeeklyReviewSchema>;
export type StudyWindow = z.infer<typeof WindowSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
export type Accent = Profile['accent'];
export type AppData = z.infer<typeof DataSchema>;
export type ExportFile = z.infer<typeof ExportSchema>;
