import { format } from 'date-fns';
import { Check, RefreshCw, Sparkles, X, Lightbulb } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useUI } from '@/app/uiStore';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Segmented } from '@/components/ui/tabs';
import { useAppData } from '@/hooks/useData';
import { useToday } from '@/hooks/useToday';
import { generatePlan, type Intensity } from '@/lib/ai/scheduler';
import { formatMinutes, fromKey } from '@/lib/date';
import { t } from '@/lib/i18n/en';
import { cn, groupBy } from '@/lib/utils';
import { useStore } from '@/store';
import { typeTone } from '@/features/plan/PlanItemRow';
import { acceptPlan } from './acceptPlan';

export function PlannerPanel({ onDone }: { onDone?: () => void }) {
  const data = useAppData();
  const today = useToday();
  const [intensity, setIntensity] = useState<Intensity>(data.profile.intensity);
  const [days, setDays] = useState<'3' | '7' | '14'>('7');
  const [seed, setSeed] = useState(1);
  const [removed, setRemoved] = useState<Set<string>>(new Set());
  const result = useMemo(() => generatePlan({ data, start: today, days: +days, intensity, seed }), [data, today, days, intensity, seed]);
  const items = result.items.filter((i) => !removed.has(i.id));
  const byDay = groupBy(items, (i) => i.date);
  const total = items.reduce((a, b) => a + b.minutes, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented label="Intensity" value={intensity} onChange={(v) => { setIntensity(v); setRemoved(new Set()); useStore.getState().updateProfile({ intensity: v }); }} options={[{ value: 'light', label: '🌱 Light' }, { value: 'balanced', label: '⚖️ Balanced' }, { value: 'intense', label: '🔥 Intense' }]} />
        <Segmented label="Range" value={days} onChange={(v) => { setDays(v); setRemoved(new Set()); }} options={[{ value: '3', label: '3 days' }, { value: '7', label: 'Week' }, { value: '14', label: '2 weeks' }]} />
        <Button variant="ghost" size="sm" onClick={() => { setSeed((s) => s + 1); setRemoved(new Set()); }}>
          <RefreshCw /> Regenerate
        </Button>
      </div>
      <div className="rounded-2xl border border-primary/20 bg-primary-soft/60 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-bold text-primary-text">
          <Lightbulb className="size-4" /> Why this plan
        </div>
        <ul className="space-y-1 text-sm text-fg-muted">
          {result.reasoning.map((r) => (
            <li key={r} className="flex gap-2"><span aria-hidden className="text-primary-text">•</span>{r}</li>
          ))}
        </ul>
      </div>
      {items.length === 0 ? (
        <EmptyState compact illustration="calendar" title={result.budgetMinutes <= 0 ? 'You’re already fully planned' : 'Nothing to schedule'} description={result.budgetMinutes <= 0 ? 'Your existing plan already covers your weekly goal for this range. Try “intense” or a longer range.' : 'Activate a roadmap, add a course or adjust your study windows in Settings.'} />
      ) : (
        <div className="space-y-4">
          {Object.entries(byDay).map(([date, list]) => (
            <section key={date}>
              <h3 className="mb-1.5 flex items-baseline justify-between text-xs font-bold uppercase tracking-wide text-fg-subtle">
                {format(fromKey(date), 'EEEE, MMM d')}
                <span className="font-semibold normal-case tracking-normal">{formatMinutes(list.reduce((a, b) => a + b.minutes, 0))}</span>
              </h3>
              <ul className="space-y-1.5">
                {list.map((i) => (
                  <li key={i.id} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3">
                    <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', typeTone[i.type])} aria-hidden />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold">{i.title}</span>
                        <Badge tone="neutral">{t.types[i.type]}</Badge>
                      </div>
                      <p className="mt-0.5 text-xs text-fg-muted"><span className="tabular-nums">{i.start}</span> · {formatMinutes(i.minutes)} — {i.reason}</p>
                    </div>
                    <button className="rounded-lg p-1.5 text-fg-subtle hover:bg-surface-2 hover:text-danger-text" aria-label={`Remove ${i.title} from draft`} onClick={() => setRemoved(new Set(removed).add(i.id))}>
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface pt-4">
        <p className="text-sm text-fg-muted">
          <span className="font-semibold text-fg">{items.length} sessions</span> · {formatMinutes(total)}
          {removed.size > 0 && <button className="ml-2 text-primary-text underline" onClick={() => setRemoved(new Set())}>restore {removed.size}</button>}
        </p>
        <Button onClick={() => { acceptPlan(items); onDone?.(); }} disabled={!items.length}>
          <Check /> Accept {items.length ? 'all' : ''}
        </Button>
      </div>
    </div>
  );
}

export default function PlannerDialog() {
  const open = useUI((s) => s.planner);
  const setOpen = useUI((s) => s.setPlanner);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent size="lg" title={<span className="flex items-center gap-2"><Sparkles className="size-5 text-primary-text" /> Generate study plan</span>} description="An offline planner balances your roadmap, courses, goals, flashcards and calendar.">
        <PlannerPanel onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
