import { format } from 'date-fns';
import { ArrowRight, CalendarDays, ChevronRight, Hourglass, Layers, Map as MapIcon, Play, Sparkles, Target } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUI } from '@/app/uiStore';
import { Mascot, type Mood } from '@/components/Mascot';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { DynamicIcon } from '@/components/ui/icon';
import { Select } from '@/components/ui/input';
import { IconChip } from '@/components/ui/misc';
import { ProgressBar } from '@/components/ui/progress';
import { useTimer } from '@/features/focus/timerStore';
import { PlanItemRow } from '@/features/plan/PlanItemRow';
import { RoadmapStepper } from '@/features/roadmap/RoadmapStepper';
import { useAppData, useStreak } from '@/hooks/useData';
import { useToday } from '@/hooks/useToday';
import { generateInsights } from '@/lib/ai/insights';
import { recommend, type Recommendation } from '@/lib/ai/recommend';
import { diffDays, formatMinutes, fromKey } from '@/lib/date';
import { goalProgress } from '@/lib/goals';
import { roadmapProgress, skillProgress } from '@/lib/roadmap';
import { isDue } from '@/lib/sm2';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';

export function RoadmapCard() {
  const roadmaps = useStore((s) => s.roadmaps.filter((r) => r.active));
  const [id, setId] = useState<string>();
  const roadmap = roadmaps.find((r) => r.id === id) ?? roadmaps[0];
  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Learning Roadmap"
        icon={<IconChip size="sm"><MapIcon /></IconChip>}
        subtitle={roadmap ? `${roadmap.title} · ${roadmapProgress(roadmap).percent}%` : undefined}
        action={
          roadmaps.length > 1 ? (
            <Select aria-label="Choose roadmap" value={roadmap?.id} onChange={(e) => setId(e.target.value)} className="h-8 max-w-[130px] text-xs">
              {roadmaps.map((r) => <option key={r.id} value={r.id}>{r.title.replace(/ \(.+\)/, '')}</option>)}
            </Select>
          ) : undefined
        }
      />
      <div className="flex-1 px-5 pb-2 pt-5">
        {roadmap ? <RoadmapStepper roadmap={roadmap} limit={5} /> : <EmptyState compact title="No active roadmap" description="Pick a curated path to get started." action={<Button size="sm" asChild><Link to="/roadmap">Browse roadmaps</Link></Button>} />}
      </div>
      {roadmap && (
        <div className="px-5 pb-5">
          <Button variant="ghost" size="sm" asChild className="w-full justify-between">
            <Link to={`/roadmap/${roadmap.id}`}>View full roadmap <ChevronRight /></Link>
          </Button>
        </div>
      )}
    </Card>
  );
}

export function TodayPlanCard() {
  const today = useToday();
  const plan = useStore((s) => s.plan);
  const setPlanner = useUI((s) => s.setPlanner);
  const items = plan.filter((p) => p.date === today).sort((a, b) => (a.start ?? '99').localeCompare(b.start ?? '99'));
  const done = items.filter((i) => i.done).length;
  const left = items.filter((i) => !i.done).reduce((a, b) => a + b.minutes, 0);
  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Today’s Plan"
        icon={<IconChip size="sm" tone="info"><CalendarDays /></IconChip>}
        subtitle={format(fromKey(today), 'EEEE, MMMM d')}
        action={items.length > 0 && <Badge tone={done === items.length ? 'success' : 'primary'}>{done}/{items.length} done</Badge>}
      />
      <div className="flex-1 px-3 pt-3">
        {items.length ? (
          <>
            <ul aria-label="Today’s plan items">
              {items.map((i) => <PlanItemRow key={i.id} item={i} />)}
            </ul>
            <p className="px-2 pt-2 text-xs text-fg-muted" aria-live="polite">
              {left > 0 ? `${formatMinutes(left)} left today — you’ve got this.` : 'Everything done. Take a well-earned rest! 🌿'}
            </p>
          </>
        ) : (
          <EmptyState compact illustration="calendar" title="Nothing planned today" description="Let the assistant draft a balanced plan in seconds." action={<Button size="sm" onClick={() => setPlanner(true)}><Sparkles /> Generate plan</Button>} />
        )}
      </div>
      <div className="px-5 pb-5 pt-3">
        <Button variant="secondary" asChild className="w-full justify-between">
          <Link to="/calendar">View full study plan <ArrowRight /></Link>
        </Button>
      </div>
    </Card>
  );
}

export function AssistantCard() {
  const data = useAppData();
  const today = useToday();
  const streak = useStreak();
  const setPlanner = useUI((s) => s.setPlanner);
  const top = useMemo(() => recommend(data, today, 60, 1)[0], [data, today]);
  const insight = useMemo(() => generateInsights(data, today)[0], [data, today]);
  const mood: Mood = streak.atRisk ? 'worried' : streak.current >= 7 ? 'excited' : new Date().getHours() >= 23 ? 'sleepy' : 'happy';
  const focus = top?.skill ? `${top.skill.toLowerCase().includes('react') ? 'React components' : top.skill}` : 'your next topic';
  return (
    <Card className="flex flex-col bg-gradient-to-b from-primary-soft/70 to-surface">
      <CardHeader title="AI Study Assistant" icon={<IconChip size="sm"><Sparkles /></IconChip>} action={<Badge tone="primary">Offline</Badge>} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <Mascot mood={mood} className="mb-1 size-11" />
          <div className="relative rounded-2xl rounded-tl-sm border border-border bg-surface p-3.5 text-sm leading-relaxed text-fg shadow-xs">
            {top ? (
              <>Based on your progress, I recommend focusing on <strong className="text-primary-text">{focus}</strong>. Would you like me to generate a personalized study plan for this week?</>
            ) : (
              <>Hi! Pick a roadmap or add a course and I’ll build you a personalized weekly plan.</>
            )}
          </div>
        </div>
        {insight && (
          <Link to={insight.action?.to ?? '/progress'} className="rounded-xl border border-dashed border-border-strong bg-surface/60 p-3 text-xs text-fg-muted transition-colors hover:border-primary/50">
            <span className="font-semibold text-fg">💡 {insight.title}</span>
          </Link>
        )}
        <div className="mt-auto space-y-2">
          <Button className="w-full" onClick={() => setPlanner(true)}>Generate Plan ✨</Button>
          <Button variant="ghost" size="sm" className="w-full" asChild>
            <Link to="/assistant">Ask the assistant</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}

const recTones = ['bg-[#fef3c7] text-[#92400e] dark:bg-[#3b2a0c] dark:text-[#fcd34d]', 'bg-[#e0f2fe] text-[#075985] dark:bg-[#0c2d44] dark:text-[#7dd3fc]', 'bg-[#ede9fe] text-[#5b21b6] dark:bg-[#2a1f4d] dark:text-[#c4b5fd]'];

export function useStartRecommendation() {
  const navigate = useNavigate();
  const start = useTimer((s) => s.start);
  const work = useStore((s) => s.profile.pomodoro.work);
  return (r: Recommendation) => {
    if (r.kind === 'cards') return navigate('/review');
    start(Math.min(r.minutes, work), 'work', { title: r.title, type: r.kind === 'project' ? 'practice' : 'learn', topicId: r.topicId, roadmapId: r.roadmapId, courseId: r.courseId, lessonId: r.lessonId, skill: r.skill });
    navigate('/focus');
  };
}

export function Recommended() {
  const data = useAppData();
  const today = useToday();
  const startRec = useStartRecommendation();
  const recs = useMemo(() => recommend(data, today, 45, 3), [data, today]);
  return (
    <section aria-labelledby="rec-title">
      <div className="mb-3 flex items-end justify-between">
        <h2 id="rec-title" className="text-[15px] font-bold">Recommended for You</h2>
        <Link to="/assistant" className="text-xs font-semibold text-primary-text hover:underline">See more</Link>
      </div>
      {recs.length ? (
        <div className="grid gap-4 md:grid-cols-3">
          {recs.map((r, i) => (
            <Card key={r.id} interactive className="flex flex-col p-5">
              <div className="flex items-start gap-3">
                <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl', recTones[i % 3])} aria-hidden>
                  <DynamicIcon name={r.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="line-clamp-1 text-sm font-bold">{r.title}</h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-fg-muted">{r.description}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                <span className="flex items-center gap-1 text-xs font-medium text-fg-muted"><Hourglass className="size-3.5" aria-hidden />{formatMinutes(r.minutes)}</span>
                <Button size="sm" variant="soft" onClick={() => startRec(r)} aria-label={`Start ${r.title}`}><Play /> Start</Button>
              </div>
              <p className="mt-2 text-2xs font-medium text-fg-subtle">{r.reason}</p>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-4"><EmptyState compact title="Recommendations appear once you pick a roadmap" action={<Button size="sm" asChild><Link to="/roadmap">Pick a roadmap</Link></Button>} /></Card>
      )}
    </section>
  );
}

export function TopSkills() {
  const roadmaps = useStore((s) => s.roadmaps);
  const skills = skillProgress(roadmaps).filter((s) => s.percent > 0 || s.doneMinutes > 0).slice(0, 5);
  const fallback = skillProgress(roadmaps).slice(0, 5);
  const list = skills.length ? skills : fallback;
  return (
    <Card>
      <CardHeader title="Top Skills" action={<Link to="/progress" className="text-xs font-semibold text-primary-text hover:underline">Details</Link>} />
      <div className="space-y-3.5 p-5">
        {list.length ? list.map((s) => (
          <div key={s.skill}>
            <div className="mb-1 flex justify-between text-xs"><span className="font-semibold text-fg">{s.skill}</span><span className="font-semibold tabular-nums text-fg-muted">{s.percent}%</span></div>
            <ProgressBar value={s.percent} size="sm" label={`${s.skill} ${s.percent}%`} />
          </div>
        )) : <p className="text-sm text-fg-muted">Skills appear as you complete roadmap topics.</p>}
      </div>
    </Card>
  );
}

const statusTone = { completed: 'success', on_track: 'success', behind: 'warning', overdue: 'danger' } as const;
const statusText = { completed: 'Completed', on_track: 'On track', behind: 'Behind', overdue: 'Overdue' } as const;

export function GoalCard() {
  const data = useAppData();
  const today = useToday();
  const goal = data.goals.map((g) => ({ g, p: goalProgress(g, data, today) })).filter((x) => x.p.status !== 'completed').sort((a, b) => a.g.deadline.localeCompare(b.g.deadline)).find((x) => x.g.title.toLowerCase().includes('react')) ?? data.goals.map((g) => ({ g, p: goalProgress(g, data, today) })).find((x) => x.p.status !== 'completed');
  return (
    <Card>
      <CardHeader title="Current Goal" icon={<IconChip size="sm" tone="danger"><Target /></IconChip>} action={<Link to="/goals" className="text-xs font-semibold text-primary-text hover:underline">{goal ? 'Edit' : 'Add'}</Link>} />
      <div className="p-5">
        {goal ? (
          <>
            <p className="font-display text-lg font-bold">{goal.g.title}</p>
            <div className="mt-3 flex items-center gap-2">
              <ProgressBar value={goal.p.percent} tone={goal.p.status === 'behind' ? 'warning' : 'primary'} label={`${goal.g.title} progress`} />
              <span className="text-xs font-bold tabular-nums">{goal.p.percent}%</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
              <Badge tone={statusTone[goal.p.status]}>{statusText[goal.p.status]}</Badge>
              <span>{goal.p.current}/{goal.p.target} {goal.p.unit} · {goal.p.daysLeft} days left</span>
            </div>
          </>
        ) : (
          <p className="text-sm text-fg-muted">Set a SMART goal and Cairn will tell you whether you’re on track.</p>
        )}
      </div>
    </Card>
  );
}

export function Countdowns() {
  const today = useToday();
  const events = useStore((s) => s.events);
  const cards = useStore((s) => s.cards);
  const upcoming = events.filter((e) => e.kind !== 'study' && e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 2);
  const due = cards.filter((c) => isDue(c, today)).length;
  return (
    <section aria-label="Upcoming deadlines and reviews" className="grid min-w-0 gap-4 md:grid-cols-3">
      {upcoming.map((e) => {
        const d = diffDays(e.date, today);
        return (
          <Link key={e.id} to="/calendar" className="card flex min-w-0 items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lift">
            <div className={cn('grid size-14 shrink-0 place-items-center rounded-2xl text-center', e.kind === 'exam' ? 'bg-danger-soft text-danger-text' : 'bg-warning-soft text-warning-text')}>
              <span><span className="block font-display text-xl font-extrabold leading-none">{d}</span><span className="text-2xs font-semibold">{d === 1 ? 'day' : 'days'}</span></span>
            </div>
            <div className="min-w-0">
              <p className="text-2xs font-bold uppercase tracking-wider text-fg-subtle">{e.kind === 'exam' ? 'Exam' : 'Deadline'}</p>
              <p className="truncate text-sm font-semibold">{e.title}</p>
              <p className="text-xs text-fg-muted">{format(fromKey(e.date), 'EEE, MMM d')}{e.start ? ` · ${e.start}` : ''}</p>
            </div>
          </Link>
        );
      })}
      <Link to={due ? '/review' : '/flashcards'} className="card flex min-w-0 items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lift">
        <IconChip tone="primary" size="lg"><Layers /></IconChip>
        <div className="min-w-0 flex-1">
          <p className="text-2xs font-bold uppercase tracking-wider text-fg-subtle">Flashcards</p>
          <p className="text-sm font-semibold">{due ? `${due} due for review` : 'All caught up!'}</p>
          <p className="text-xs text-fg-muted">{due ? `≈ ${Math.max(2, Math.round(due * 0.8))} min · keep memories fresh` : 'Add cards from your notes'}</p>
        </div>
        <ChevronRight className="size-4 text-fg-subtle" aria-hidden />
      </Link>
    </section>
  );
}
