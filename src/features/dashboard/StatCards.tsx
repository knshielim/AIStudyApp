import { BookOpen, Clock, Flame, Snowflake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CountUp } from '@/components/ui/count-up';
import { IconChip } from '@/components/ui/misc';
import { ProgressBar, ProgressRing } from '@/components/ui/progress';
import { Tooltip } from '@/components/ui/tooltip';
import { useStreak } from '@/hooks/useData';
import { useToday } from '@/hooks/useToday';
import { weekMinutes, overallProgress } from '@/lib/progress';
import { useStore } from '@/store';
import { cn } from '@/lib/utils';

function StatCard({ children, to, label }: { children: React.ReactNode; to: string; label: string }) {
  return (
    <Link to={to} aria-label={label} className="card group flex items-center justify-between gap-3 p-5 transition-all duration-base ease-out hover:-translate-y-0.5 hover:shadow-lift">
      {children}
    </Link>
  );
}

export function StatCards() {
  const today = useToday();
  const streak = useStreak();
  const sessions = useStore((s) => s.sessions);
  const roadmaps = useStore((s) => s.roadmaps);
  const courses = useStore((s) => s.courses);
  const goalH = useStore((s) => s.profile.weeklyHourGoal);
  const tokens = useStore((s) => s.profile.freezeTokens);
  const minDay = useStore((s) => s.profile.minDayMinutes);
  const week = weekMinutes(sessions, today) / 60;
  const overall = overallProgress(roadmaps, courses);
  const enrolled = courses.filter((c) => c.status !== 'planned').length;
  const active = courses.filter((c) => c.status === 'active').length;

  return (
    <section aria-label="Key stats" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard to="/progress" label={`Study streak ${streak.current} days`}>
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg-muted">Study Streak</p>
          <p className="mt-1 font-display text-[28px] font-extrabold leading-tight text-fg">
            <CountUp value={streak.current} /> <span className="text-lg font-bold">day{streak.current === 1 ? '' : 's'}</span>
          </p>
          <p className={cn('mt-0.5 line-clamp-2 text-xs font-medium', streak.atRisk ? 'text-warning-text' : 'text-fg-muted')}>
            {streak.current === 0 ? `Study ${minDay} min to start one` : streak.atRisk ? `${minDay} min today keeps it alive` : 'Keep it up!'}
          </p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <IconChip tone="accent" size="lg" className={cn(streak.todayDone && 'animate-float')}><Flame /></IconChip>
          <Tooltip content={`${tokens} streak freeze token${tokens === 1 ? '' : 's'} — auto-used if you miss a day`}>
            <span className="flex items-center gap-0.5 text-2xs font-semibold text-info-text"><Snowflake className="size-3" aria-hidden />{tokens}</span>
          </Tooltip>
        </div>
      </StatCard>
      <StatCard to="/progress" label={`Overall progress ${overall}%`}>
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg-muted">Overall Progress</p>
          <p className="mt-1 font-display text-[28px] font-extrabold leading-tight text-fg"><CountUp value={overall} suffix="%" /></p>
          <p className="mt-0.5 line-clamp-2 text-xs font-medium text-fg-muted">{overall >= 50 ? 'Great progress — keep going!' : overall > 0 ? 'Every stone counts.' : 'Your journey starts here.'}</p>
        </div>
        <ProgressRing value={overall} size={60} stroke={7} label={`Overall progress ${overall}%`} />
      </StatCard>
      <StatCard to="/courses" label={`${enrolled} courses enrolled`}>
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg-muted">Courses Enrolled</p>
          <p className="mt-1 font-display text-[28px] font-extrabold leading-tight text-fg"><CountUp value={enrolled} /></p>
          <p className="mt-0.5 line-clamp-2 text-xs font-medium text-fg-muted">{active ? `${active} active · Keep learning!` : 'Keep learning!'}</p>
        </div>
        <IconChip tone="success" size="lg"><BookOpen /></IconChip>
      </StatCard>
      <StatCard to="/progress" label={`${week.toFixed(1)} hours this week`}>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-fg-muted">Hours This Week</p>
          <p className="mt-1 font-display text-[28px] font-extrabold leading-tight text-fg"><CountUp value={week} decimals={1} /></p>
          <div className="mt-1.5 flex items-center gap-2">
            <ProgressBar value={(week / goalH) * 100} size="sm" label="Weekly goal progress" tone={week >= goalH ? 'success' : 'primary'} />
            <span className="shrink-0 text-xs font-medium text-fg-muted">Goal: {goalH}h</span>
          </div>
        </div>
        <IconChip tone="info" size="lg"><Clock /></IconChip>
      </StatCard>
    </section>
  );
}
