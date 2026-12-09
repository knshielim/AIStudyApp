import { addMonths, endOfMonth, endOfWeek, format, startOfMonth, startOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { useToday } from '@/hooks/useToday';
import { dayKey, fromKey, rangeKeys } from '@/lib/date';
import { minutesByDay } from '@/lib/streak';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';

export function MiniCalendar() {
  const today = useToday();
  const navigate = useNavigate();
  const [month, setMonth] = useState(() => startOfMonth(fromKey(today)));
  const plan = useStore((s) => s.plan);
  const events = useStore((s) => s.events);
  const sessions = useStore((s) => s.sessions);
  const studied = useMemo(() => minutesByDay(sessions), [sessions]);
  const planned = useMemo(() => {
    const set = new Set(plan.map((p) => p.date));
    for (const e of events) if (!e.repeatWeekdays) set.add(e.date);
    return set;
  }, [plan, events]);
  const exams = useMemo(() => new Set(events.filter((e) => e.kind !== 'study').map((e) => e.date)), [events]);
  const days = rangeKeys(dayKey(startOfWeek(month, { weekStartsOn: 1 })), dayKey(endOfWeek(endOfMonth(month), { weekStartsOn: 1 })));
  const m = format(month, 'yyyy-MM');
  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Study Calendar"
        subtitle={format(month, 'MMMM yyyy')}
        action={
          <div className="flex gap-1">
            <Button size="icon-sm" variant="ghost" onClick={() => setMonth(addMonths(month, -1))} aria-label="Previous month"><ChevronLeft /></Button>
            <Button size="icon-sm" variant="ghost" onClick={() => setMonth(addMonths(month, 1))} aria-label="Next month"><ChevronRight /></Button>
          </div>
        }
      />
      <div className="flex-1 px-4 pb-2 pt-4">
        <div className="grid grid-cols-7 text-center text-2xs font-semibold text-fg-subtle" aria-hidden>
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <div key={d} className="py-1">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-y-0.5" role="grid" aria-label={`Calendar for ${format(month, 'MMMM yyyy')}`}>
          {days.map((d) => {
            const inMonth = d.startsWith(m);
            const isToday = d === today;
            const did = (studied.get(d) ?? 0) > 0;
            const label = `${format(fromKey(d), 'EEEE, MMMM d')}${planned.has(d) ? ', has plans' : ''}${exams.has(d) ? ', deadline or exam' : ''}${did ? ', studied' : ''}`;
            return (
              <button
                key={d}
                role="gridcell"
                aria-label={label}
                aria-current={isToday ? 'date' : undefined}
                onClick={() => navigate(`/calendar?date=${d}&view=day`)}
                className={cn(
                  'relative mx-auto grid size-9 place-items-center rounded-full text-xs font-medium transition-colors hover:bg-surface-2',
                  !inMonth && 'text-fg-subtle/50',
                  inMonth && 'text-fg',
                  did && !isToday && inMonth && 'bg-primary-soft/60 text-primary-text',
                  isToday && 'bg-primary font-bold text-primary-fg hover:bg-primary-strong',
                )}
              >
                {Number(d.slice(8))}
                {(planned.has(d) || exams.has(d)) && !isToday && (
                  <span className={cn('absolute bottom-1 size-1 rounded-full', exams.has(d) ? 'bg-danger' : 'bg-primary')} aria-hidden />
                )}
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex flex-wrap gap-3 px-1 text-2xs text-fg-muted">
          <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary-soft ring-1 ring-primary/30" />Studied</span>
          <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-primary" />Planned</span>
          <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-danger" />Exam/deadline</span>
        </div>
      </div>
      <div className="px-5 pb-5 pt-2">
        <Button variant="ghost" size="sm" asChild className="w-full justify-between">
          <Link to="/calendar">View full calendar <ChevronRight /></Link>
        </Button>
      </div>
    </Card>
  );
}
