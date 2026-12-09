import { addDaysKey, dayKey, diffDays, weekStartKey } from '../date';
import { goalProgress } from '../goals';
import { averageSessionLength, bestTimeOfDay, courseProgress, focusScore, minutesBySkill, minutesInRange, sessionsInRange, weekMinutes } from '../progress';
import { stageProgress, sortedStages } from '../roadmap';
import type { AppData } from '../schema';
import { isDue } from '../sm2';
import { computeStreak, minutesByDay } from '../streak';
import { pct, sum } from '../utils';

export type InsightTone = 'positive' | 'warning' | 'info' | 'tip';
export interface Insight {
  id: string;
  tone: InsightTone;
  title: string;
  detail: string;
  /** Higher = more important (sorting). */
  weight: number;
  action?: { label: string; to: string };
}

const h = (min: number) => Math.round((min / 60) * 10) / 10;

/** Rule-based insight engine. Each rule is independent and only fires when it has enough data. */
export function generateInsights(data: AppData, today: string): Insight[] {
  const out: Insight[] = [];
  const s = data.sessions;
  const last28 = sessionsInRange(s, addDaysKey(today, -27), today);

  // 1. Weekend vs weekday intensity
  if (last28.length >= 8) {
    const byDay = minutesByDay(last28);
    let we = 0, wd = 0;
    for (const [k, m] of byDay) {
      if ([0, 6].includes(new Date(k + 'T12:00').getDay())) we += m;
      else wd += m;
    }
    const weAvg = we / 8, wdAvg = wd / 20;
    if (wdAvg > 0 && weAvg / wdAvg > 1.2)
      out.push({ id: 'weekend', tone: 'info', weight: 40, title: `You study ${Math.round((weAvg / wdAvg - 1) * 100)}% more on weekends`, detail: 'Weekends are your power days. Schedule deep, project-style work there and keep weekdays light.' });
    else if (weAvg > 0 && wdAvg / weAvg > 1.2)
      out.push({ id: 'weekday', tone: 'info', weight: 35, title: `Weekdays are your strongest days (+${Math.round((wdAvg / weAvg - 1) * 100)}%)`, detail: 'Consider a short weekend review so Monday starts warm.' });
  }

  // 2. Goals behind schedule
  for (const g of data.goals) {
    const p = goalProgress(g, data, today);
    if (p.status === 'behind')
      out.push({ id: `goal-${g.id}`, tone: 'warning', weight: 90, title: `“${g.title}” is behind schedule`, detail: `${p.percent}% done vs ${p.expected}% of time elapsed. Aim for ${p.perWeekNeeded} ${p.unit}/week to finish by ${g.deadline}.`, action: { label: 'Rebalance plan', to: '/assistant?plan=1' } });
    else if (p.status === 'on_track' && p.percent >= 75)
      out.push({ id: `goal-near-${g.id}`, tone: 'positive', weight: 50, title: `Almost there: “${g.title}” is ${p.percent}% done`, detail: 'One more focused push and you can celebrate.' });
  }

  // 3. Focus drops late at night
  const rated = s.filter((x) => x.focusRating);
  const late = rated.filter((x) => new Date(x.start).getHours() >= 21);
  const early = rated.filter((x) => new Date(x.start).getHours() < 21);
  if (late.length >= 5 && early.length >= 5) {
    const avg = (xs: typeof rated) => sum(xs.map((x) => x.focusRating!)) / xs.length;
    if (avg(early) - avg(late) >= 0.3)
      out.push({ id: 'late-focus', tone: 'tip', weight: 55, title: 'Your focus score drops after 9 PM', detail: `Average focus ${avg(late).toFixed(1)}/5 late vs ${avg(early).toFixed(1)}/5 earlier. Move hard topics earlier and keep late sessions for review.` });
  }

  // 4. Overdue flashcards
  const overdue = data.cards.filter((c) => c.due < today).length;
  const dueToday = data.cards.filter((c) => isDue(c, today)).length;
  if (overdue > 0) out.push({ id: 'overdue', tone: 'warning', weight: 70, title: `${overdue} flashcard${overdue > 1 ? 's' : ''} overdue`, detail: `${dueToday} due in total. A ${Math.max(5, Math.round(dueToday * 0.8))}-minute review clears the backlog.`, action: { label: 'Review now', to: '/review' } });
  else if (dueToday > 0) out.push({ id: 'due', tone: 'info', weight: 45, title: `${dueToday} flashcards due today`, detail: 'Reviewing on the due day keeps intervals growing.', action: { label: 'Review', to: '/review' } });

  // 5. Streak at risk / streak praise
  const streak = computeStreak(minutesByDay(s), { today, minMinutes: data.profile.minDayMinutes, frozenDays: data.frozenDays });
  if (streak.atRisk) out.push({ id: 'streak-risk', tone: 'warning', weight: 85, title: `Your ${streak.current}-day streak needs ${data.profile.minDayMinutes} minutes today`, detail: 'Even a tiny session counts. Start a 10-minute focus timer and keep the chain alive.', action: { label: 'Start focus', to: '/focus' } });
  else if (streak.current >= 7) out.push({ id: 'streak', tone: 'positive', weight: 30, title: `${streak.current}-day streak — that’s a habit now`, detail: streak.current >= streak.longest ? 'This is your longest streak ever. 🔥' : `Your record is ${streak.longest} days. ${streak.longest - streak.current} more to beat it!` });

  // 6. Weekly hours vs goal (pace)
  const weekStart = weekStartKey(today);
  const done = weekMinutes(s, today);
  const goalMin = data.profile.weeklyHourGoal * 60;
  const daysIn = diffDays(today, weekStart) + 1;
  const expected = (goalMin * daysIn) / 7;
  if (done >= goalMin) out.push({ id: 'week-goal', tone: 'positive', weight: 60, title: 'Weekly goal smashed! 🎉', detail: `${h(done)} h of ${data.profile.weeklyHourGoal} h done. Anything extra is a bonus — rest is productive too.` });
  else if (done < expected * 0.7 && daysIn >= 3) out.push({ id: 'week-pace', tone: 'warning', weight: 65, title: `You’re ${h(expected - done)} h behind this week’s pace`, detail: `${h(goalMin - done)} h to go in ${8 - daysIn} day${8 - daysIn > 1 ? 's' : ''} — about ${Math.round((goalMin - done) / Math.max(1, 8 - daysIn))} min/day.`, action: { label: 'Plan the rest', to: '/assistant?plan=1' } });

  // 7. Best time of day
  const best = bestTimeOfDay(last28).best;
  if (best && last28.length >= 6) out.push({ id: 'best-time', tone: 'info', weight: 30, title: `${best.label} is your golden hour`, detail: `${h(best.minutes)} h of your last 4 weeks happened then. Protect that slot in your calendar.` });

  // 8. Neglected skill
  const recentSkills = new Set(minutesBySkill(sessionsInRange(s, addDaysKey(today, -10), today), data.roadmaps, data.courses).map((x) => x.skill));
  const olderSkills = minutesBySkill(sessionsInRange(s, addDaysKey(today, -45), addDaysKey(today, -11)), data.roadmaps, data.courses);
  const neglected = olderSkills.find((x) => !recentSkills.has(x.skill) && x.skill !== 'General' && x.minutes >= 60);
  if (neglected) out.push({ id: 'neglected', tone: 'tip', weight: 42, title: `${neglected.skill} hasn’t had attention in 10+ days`, detail: 'A 15-minute refresher now is cheaper than relearning later.' });

  // 9. Session length
  const avg = averageSessionLength(last28);
  if (last28.length >= 5 && avg < 20) out.push({ id: 'short-sessions', tone: 'tip', weight: 35, title: `Your sessions average ${avg} minutes`, detail: 'Try a 25-minute Pomodoro to get past the warm-up phase into deep focus.', action: { label: 'Open timer', to: '/focus' } });
  else if (last28.length >= 5 && avg > 75) out.push({ id: 'long-sessions', tone: 'tip', weight: 35, title: `Long sessions (avg ${avg} min) — remember to take breaks`, detail: 'Short breaks every 25–50 minutes improve retention.' });

  // 10. Plan completion (focus score)
  const fs = focusScore(data.plan, addDaysKey(today, -7), addDaysKey(today, -1));
  if (fs.planned >= 60) out.push(fs.percent >= 80
    ? { id: 'plan-hit', tone: 'positive', weight: 40, title: `You completed ${fs.percent}% of last week’s plan`, detail: 'Your plans are realistic and you follow through. Consider a slightly more intense plan.' }
    : { id: 'plan-miss', tone: 'tip', weight: 48, title: `Only ${fs.percent}% of last week’s plan got done`, detail: 'Plans that are too ambitious feel bad. Try the “light” intensity or fewer study days.', action: { label: 'Regenerate lighter', to: '/assistant?plan=1' } });

  // 11. Week-over-week trend
  const lastWeek = minutesInRange(s, addDaysKey(weekStart, -7), addDaysKey(weekStart, -1));
  const prevWeek = minutesInRange(s, addDaysKey(weekStart, -14), addDaysKey(weekStart, -8));
  if (lastWeek > 0 && prevWeek > 0) {
    const change = pct(lastWeek - prevWeek, prevWeek);
    if (Math.abs(change) >= 15) out.push({ id: 'trend', tone: change > 0 ? 'positive' : 'info', weight: 33, title: `Last week was ${Math.abs(change)}% ${change > 0 ? 'up' : 'down'} on the week before`, detail: `${h(lastWeek)} h vs ${h(prevWeek)} h.${change < 0 ? ' Dips happen — consistency beats intensity.' : ' Momentum is building!'}` });
  }

  // 12. Stalled course
  for (const c of data.courses.filter((c) => c.status === 'active')) {
    const lastDone = c.modules.flatMap((m) => m.lessons).filter((l) => l.doneAt).map((l) => l.doneAt!).sort().pop();
    const lastSession = s.filter((x) => x.courseId === c.id).map((x) => x.start).sort().pop();
    const last = [lastDone, lastSession].filter(Boolean).sort().pop();
    if (last && diffDays(today, dayKey(last)) >= 14) out.push({ id: `stalled-${c.id}`, tone: 'tip', weight: 38, title: `${c.title} has stalled`, detail: `No progress in ${diffDays(today, dayKey(last))} days (${courseProgress(c).percent}% done). Pause it intentionally or schedule one lesson.`, action: { label: 'Open course', to: `/courses/${c.id}` } });
  }

  // 13. Upcoming exam / deadline
  const upcoming = data.events.filter((e) => e.kind !== 'study' && e.date >= today && diffDays(e.date, today) <= 14).sort((a, b) => a.date.localeCompare(b.date))[0];
  if (upcoming) out.push({ id: `event-${upcoming.id}`, tone: 'warning', weight: 75 - diffDays(upcoming.date, today), title: `${upcoming.title} in ${diffDays(upcoming.date, today)} day${diffDays(upcoming.date, today) === 1 ? '' : 's'}`, detail: 'Front-load review sessions now and keep the day before light.', action: { label: 'View calendar', to: '/calendar' } });

  // 14. Stage nearly cleared
  for (const r of data.roadmaps.filter((r) => r.active)) {
    const stage = sortedStages(r).find((st) => {
      const p = stageProgress(st);
      return p.percent >= 60 && p.percent < 100;
    });
    if (stage) {
      const left = stage.topics.filter((t) => t.status !== 'done').length;
      out.push({ id: `stage-${stage.id}`, tone: 'positive', weight: 44, title: `${left} topic${left > 1 ? 's' : ''} left to clear “${stage.title}”`, detail: `You’re ${stageProgress(stage).percent}% through. Clearing it unlocks the next stage of ${r.title}.`, action: { label: 'Open roadmap', to: `/roadmap/${r.id}` } });
    }
  }

  // 15. Record within reach
  if (streak.current > 0 && streak.longest > streak.current && streak.longest - streak.current <= 3)
    out.push({ id: 'record', tone: 'positive', weight: 46, title: `${streak.longest - streak.current} day${streak.longest - streak.current > 1 ? 's' : ''} from your streak record`, detail: `Your best is ${streak.longest} days. You’ve got this.` });

  // 16. Freeze tokens reminder
  if (data.profile.freezeTokens === 0 && streak.current >= 5) out.push({ id: 'no-freeze', tone: 'info', weight: 20, title: 'No streak freezes left', detail: 'You earn a freeze token for every 7-day streak. Study today to stay safe.' });

  return out.sort((a, b) => b.weight - a.weight);
}
