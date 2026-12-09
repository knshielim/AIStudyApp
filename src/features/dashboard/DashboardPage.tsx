import { format } from 'date-fns';
import { Plus, Sparkles } from 'lucide-react';
import { useUI } from '@/app/uiStore';
import { Button } from '@/components/ui/button';
import { useStreak } from '@/hooks/useData';
import { greeting } from '@/lib/date';
import { useStore } from '@/store';
import { AnalyticsCard } from './AnalyticsCard';
import { MiniCalendar } from './MiniCalendar';
import { StatCards } from './StatCards';
import { AssistantCard, Countdowns, GoalCard, Recommended, RoadmapCard, TodayPlanCard, TopSkills } from './widgets';

export default function DashboardPage() {
  const name = useStore((s) => s.profile.name);
  const isDemo = useStore((s) => s.isDemo);
  const streak = useStreak();
  const setPlanner = useUI((s) => s.setPlanner);
  const setQuickLog = useUI((s) => s.setQuickLog);
  const now = new Date();
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-fg-muted">{format(now, 'EEEE, d MMMM yyyy')}</p>
          <h1 className="mt-0.5 text-2xl font-extrabold sm:text-[28px]">
            {greeting(now)}, {name || 'friend'} <span aria-hidden>👋</span>
          </h1>
          <p className="mt-1 text-sm text-fg-muted">
            {streak.atRisk ? 'Your streak is waiting — a short session today keeps it alive.' : streak.todayDone ? 'Today already counts. Anything more is a bonus!' : 'Ready to stack another stone on your cairn?'}
            {isDemo && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-2xs font-bold text-accent-text">Demo data</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setQuickLog(true)}><Plus /> Log time</Button>
          <Button onClick={() => setPlanner(true)}><Sparkles /> Generate plan</Button>
        </div>
      </div>
      <StatCards />
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4 [&>*]:h-full"><RoadmapCard /></div>
        <div className="xl:col-span-5 [&>*]:h-full"><TodayPlanCard /></div>
        <div className="lg:col-span-2 xl:col-span-3 [&>*]:h-full"><AssistantCard /></div>
      </div>
      <div className="grid gap-4 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-9"><Recommended /></div>
        <div className="min-w-0 xl:col-span-3 xl:pt-8 [&>*]:h-full"><GoalCard /></div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4 [&>*]:h-full"><MiniCalendar /></div>
        <div className="xl:col-span-5 [&>*]:h-full"><AnalyticsCard /></div>
        <div className="lg:col-span-2 xl:col-span-3 [&>*]:h-full"><TopSkills /></div>
      </div>
      <Countdowns />
    </div>
  );
}
