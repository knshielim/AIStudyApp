import { addDaysKey, formatMinutes, weekStartKey } from '../date';
import { goalProgress } from '../goals';
import { minutesInRange, weekMinutes } from '../progress';
import { findTopic, roadmapProgress } from '../roadmap';
import type { AppData, PlanItem } from '../schema';
import { isDue } from '../sm2';
import { computeStreak, minutesByDay } from '../streak';
import { generateInsights, type Insight } from './insights';
import { recommend, type Recommendation } from './recommend';
import { generatePlan } from './scheduler';

export type Intent = 'today' | 'hours' | 'goals' | 'plan' | 'streak' | 'cards' | 'insights' | 'explain' | 'quiz' | 'greeting' | 'thanks' | 'help' | 'unknown';

export interface ChatAction {
  label: string;
  kind: 'navigate' | 'accept-plan' | 'open-planner' | 'start-focus';
  to?: string;
}

export interface BotReply {
  intent: Intent;
  text: string;
  recommendations?: Recommendation[];
  insights?: Insight[];
  plan?: PlanItem[];
  stats?: { label: string; value: string }[];
  actions?: ChatAction[];
}

const numberWords: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, a: 1 };

/** Keyword/regex intent classifier with simple scoring. */
export function classify(message: string): { intent: Intent; days?: number; minutes?: number; subject?: string } {
  const m = message.toLowerCase().trim();
  const daysMatch = m.match(/(\d+|one|two|three|four|five|six|seven)\s*(day|days)/);
  const days = daysMatch ? (numberWords[daysMatch[1]] ?? parseInt(daysMatch[1], 10)) : /week/.test(m) ? 7 : /tomorrow/.test(m) ? 1 : undefined;
  const minMatch = m.match(/(\d+)\s*(min|minutes|m\b)/);
  const hourMatch = m.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hour|hours)\b/);
  const minutes = minMatch ? +minMatch[1] : hourMatch ? Math.round(+hourMatch[1] * 60) : undefined;
  const explain = m.match(/^(?:explain|what is|what are|what's|tell me about|teach me)\s+(.+?)\??$/);

  if (/^plan\b/.test(m) || (/\b(plan|schedule|timetable)\b/.test(m) && /\b(make|create|build|generate|give|plan for|next|draft)\b/.test(m))) return { intent: 'plan', days: Math.min(14, days ?? 7) };
  if (/\b(on track|behind|goal|goals|deadline)\b/.test(m)) return { intent: 'goals' };
  if (/\b(how (many|much)|total|hours|time)\b.*\b(study|studied|learn|spent|week|today|month)\b|\bhours\b.*\bweek\b/.test(m)) return { intent: 'hours', days };
  if (/\b(what should i|what to|what do i|recommend|suggest|next|today)\b/.test(m) && /\b(study|learn|do|work|next|today)\b/.test(m)) return { intent: 'today', minutes };
  if (/\bstreak\b/.test(m)) return { intent: 'streak' };
  if (/\b(flashcards?|cards?|review|due)\b/.test(m)) return { intent: 'cards' };
  if (/\b(quiz|test me)\b/.test(m)) return { intent: 'quiz' };
  if (/\b(insight|how am i doing|progress|analy[sz]e|stats|doing)\b/.test(m)) return { intent: 'insights' };
  if (explain) return { intent: 'explain', subject: explain[1].replace(/^(a|an|the)\s+/, '') };
  if (/^(hi|hello|hey|yo|good (morning|afternoon|evening))\b/.test(m)) return { intent: 'greeting' };
  if (/\b(thanks|thank you|cheers|ty)\b/.test(m)) return { intent: 'thanks' };
  if (/\b(help|what can you do|commands)\b/.test(m)) return { intent: 'help' };
  if (minutes) return { intent: 'today', minutes };
  return { intent: 'unknown' };
}

export const suggestions = [
  'What should I study today?',
  'How many hours did I study this week?',
  'Am I on track for my goal?',
  'Make me a plan for the next 3 days',
  'I have 25 minutes — what should I do?',
  'How am I doing?',
];

/** Offline assistant: answers using only local data. */
export function reply(message: string, data: AppData, today: string, now = new Date()): BotReply {
  const { intent, days, minutes, subject } = classify(message);
  const name = data.profile.name || 'there';
  switch (intent) {
    case 'today': {
      const available = minutes ?? 60;
      const recs = recommend(data, today, available, 3);
      const todays = data.plan.filter((p) => p.date === today && !p.done);
      if (!recs.length) return { intent, text: 'You have nothing queued yet. Activate a roadmap or add a course and I’ll suggest the perfect next step.', actions: [{ label: 'Browse roadmaps', kind: 'navigate', to: '/roadmap' }] };
      return {
        intent,
        text: `${todays.length ? `You have ${todays.length} item${todays.length > 1 ? 's' : ''} left on today’s plan. ` : ''}With ${formatMinutes(available)} available, here’s what I’d do — top pick first:`,
        recommendations: recs,
        actions: [{ label: `Start ${Math.min(available, 25)}-min focus`, kind: 'start-focus' }],
      };
    }
    case 'hours': {
      const week = weekMinutes(data.sessions, today);
      const todayMin = minutesInRange(data.sessions, today, today);
      const lastWeekStart = addDaysKey(weekStartKey(today), -7);
      const lastWeek = minutesInRange(data.sessions, lastWeekStart, addDaysKey(lastWeekStart, 6));
      const month = minutesInRange(data.sessions, addDaysKey(today, -29), today);
      const goal = data.profile.weeklyHourGoal * 60;
      return {
        intent,
        text: week >= goal ? `You’ve studied ${formatMinutes(week)} this week — goal reached! 🎉` : `You’ve studied ${formatMinutes(week)} this week. ${formatMinutes(goal - week)} to go for your ${data.profile.weeklyHourGoal} h goal.`,
        stats: [
          { label: 'Today', value: formatMinutes(todayMin) },
          { label: 'This week', value: formatMinutes(week) },
          { label: 'Last week', value: formatMinutes(lastWeek) },
          { label: 'Last 30 days', value: formatMinutes(month) },
        ],
        actions: [{ label: 'Open analytics', kind: 'navigate', to: '/progress' }],
      };
    }
    case 'goals': {
      if (!data.goals.length) return { intent, text: 'You haven’t set any goals yet. A goal with a deadline lets me tell you if you’re on track.', actions: [{ label: 'Create a goal', kind: 'navigate', to: '/goals?new=1' }] };
      const rows = data.goals.map((g) => ({ g, p: goalProgress(g, data, today) }));
      const behind = rows.filter((r) => r.p.status === 'behind' || r.p.status === 'overdue');
      const label = { completed: '✅ done', on_track: '🟢 on track', behind: '🟠 behind', overdue: '🔴 overdue' } as const;
      return {
        intent,
        text: behind.length
          ? `${behind.length} of your ${rows.length} goals need attention. For “${behind[0].g.title}” aim for about ${behind[0].p.perWeekNeeded} ${behind[0].p.unit}/week from now.`
          : `Great news, ${name} — every active goal is on track. Keep the rhythm going!`,
        stats: rows.map((r) => ({ label: r.g.title, value: `${r.p.percent}% · ${label[r.p.status]}` })),
        actions: behind.length ? [{ label: 'Rebalance my plan', kind: 'open-planner' }] : [{ label: 'View goals', kind: 'navigate', to: '/goals' }],
      };
    }
    case 'plan': {
      const n = days ?? 7;
      const res = generatePlan({ data, start: today, days: n, seed: now.getTime() % 1000 });
      if (!res.items.length && res.budgetMinutes <= 0)
        return { intent, text: `Your next ${n} day${n > 1 ? 's are' : ' is'} already fully planned for your ${data.profile.weeklyHourGoal} h/week goal. Try a longer range or the “intense” setting in the planner.`, actions: [{ label: 'Open planner', kind: 'open-planner' }] };
      if (!res.items.length) return { intent, text: 'I couldn’t find anything to schedule. Check that you have study days and windows set in Settings, and an active roadmap or course.', actions: [{ label: 'Open settings', kind: 'navigate', to: '/settings' }] };
      return {
        intent,
        text: `Here’s a ${n}-day plan: ${res.items.length} blocks, ${formatMinutes(res.totalMinutes)} in total. ${res.reasoning[1] ?? ''}`,
        plan: res.items,
        actions: [
          { label: 'Accept plan', kind: 'accept-plan' },
          { label: 'Tweak in planner', kind: 'open-planner' },
        ],
      };
    }
    case 'streak': {
      const s = computeStreak(minutesByDay(data.sessions), { today, minMinutes: data.profile.minDayMinutes, frozenDays: data.frozenDays });
      return {
        intent,
        text: s.current
          ? `You’re on a ${s.current}-day streak 🔥 (record: ${s.longest}).${s.atRisk ? ` Study ${data.profile.minDayMinutes}+ minutes today to keep it alive.` : ' Today is already counted.'}`
          : `No active streak yet — a ${data.profile.minDayMinutes}-minute session today starts one.`,
        stats: [
          { label: 'Current', value: `${s.current} days` },
          { label: 'Longest', value: `${s.longest} days` },
          { label: 'Freeze tokens', value: String(data.profile.freezeTokens) },
        ],
        actions: s.atRisk || !s.current ? [{ label: 'Start a quick session', kind: 'start-focus' }] : undefined,
      };
    }
    case 'cards': {
      const due = data.cards.filter((c) => isDue(c, today)).length;
      return due
        ? { intent, text: `${due} flashcard${due > 1 ? 's are' : ' is'} due. That’s roughly ${Math.max(3, Math.round(due * 0.8))} minutes of review.`, actions: [{ label: 'Review now', kind: 'navigate', to: '/review' }] }
        : { intent, text: 'No cards due — your memory is in great shape. Add new cards from your notes to keep growing.', actions: [{ label: 'Open flashcards', kind: 'navigate', to: '/flashcards' }] };
    }
    case 'quiz':
      return { intent, text: 'Let’s test what you know! I’ll build a multiple-choice quiz from your flashcards and notes.', actions: [{ label: 'Start quiz', kind: 'navigate', to: '/assistant?tab=quiz' }] };
    case 'insights': {
      const ins = generateInsights(data, today).slice(0, 3);
      const progress = data.roadmaps.filter((r) => r.active).map((r) => `${r.title}: ${roadmapProgress(r).percent}%`).join(' · ');
      return { intent, text: `Here’s what stands out${progress ? ` (${progress})` : ''}:`, insights: ins, actions: [{ label: 'All insights', kind: 'navigate', to: '/progress' }] };
    }
    case 'explain': {
      const q = (subject ?? '').toLowerCase();
      const hit = data.roadmaps.flatMap((r) => r.stages.flatMap((s) => s.topics)).find((t) => t.title.toLowerCase().includes(q) || q.includes(t.title.toLowerCase()));
      if (hit) {
        const full = findTopic(data.roadmaps, hit.id)!;
        return {
          intent,
          text: `**${hit.title}** — ${hit.description ?? 'a topic in your roadmap.'}${hit.practice ? `\n\nPractice idea: ${hit.practice}` : ''}\n\nGood resources: ${hit.resources.map((r) => `[${r.title}](${r.url})`).join(', ') || 'none yet'}.`,
          actions: [{ label: 'Open in roadmap', kind: 'navigate', to: `/roadmap/${full.roadmap.id}?topic=${hit.id}` }],
        };
      }
      return { intent, text: `I don’t have “${subject}” in your roadmaps yet. Connect an AI key in Settings for free-form explanations, or search the official docs.` };
    }
    case 'greeting':
      return { intent, text: `Hi ${name}! 👋 I can plan your week, suggest what to study next, check your goals, or quiz you. What would you like?` };
    case 'thanks':
      return { intent, text: 'Anytime! One stone at a time. 🪨' };
    case 'help':
      return { intent, text: 'Try asking me:\n• “What should I study today?”\n• “How many hours did I study this week?”\n• “Am I on track for my goal?”\n• “Make me a plan for the next 3 days”\n• “Explain React Components”\n• “Quiz me”' };
    default:
      return { intent: 'unknown', text: 'I’m not sure I got that. I work fully offline, so I understand questions about your plan, hours, goals, streak, flashcards and topics. Try one of the suggestions below.' };
  }
}

/** Compact context for the optional LLM — only what is needed, never the full dataset. */
export function llmContext(data: AppData, today: string) {
  const week = weekMinutes(data.sessions, today);
  const roadmaps = data.roadmaps.filter((r) => r.active).map((r) => `${r.title} (${roadmapProgress(r).percent}%)`).join(', ');
  const goals = data.goals.map((g) => {
    const p = goalProgress(g, data, today);
    return `${g.title}: ${p.percent}% (${p.status}, due ${g.deadline})`;
  });
  const next = recommend(data, today, 60, 3).map((r) => r.title).join(', ');
  return [
    `Learner: ${data.profile.name || 'student'} (${data.profile.role}). Today is ${today}.`,
    `Weekly goal ${data.profile.weeklyHourGoal} h; studied ${Math.round(week / 6) / 10} h this week.`,
    roadmaps && `Active roadmaps: ${roadmaps}.`,
    goals.length ? `Goals: ${goals.join('; ')}.` : '',
    next && `Suggested next topics: ${next}.`,
  ].filter(Boolean).join('\n');
}
