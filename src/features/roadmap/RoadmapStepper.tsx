import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sortedStages, stageProgress, stageState } from '@/lib/roadmap';
import type { Roadmap } from '@/lib/schema';
import { cn } from '@/lib/utils';
import { StageBadge } from './StageBadge';

/** Vertical stepper of roadmap stages (dashboard + roadmap list view). */
export function RoadmapStepper({ roadmap, limit, onSelect, selectedId }: { roadmap: Roadmap; limit?: number; onSelect?: (stageId: string) => void; selectedId?: string }) {
  const stages = sortedStages(roadmap);
  const states = stages.map((s) => stageState(s, roadmap));
  let from = 0;
  if (limit) {
    const current = states.findIndex((s) => s !== 'completed');
    from = Math.max(0, Math.min(stages.length - limit, (current < 0 ? stages.length : current) - 2));
  }
  const visible = stages.slice(from, limit ? from + limit : undefined);
  return (
    <ol className="relative">
      {visible.map((stage, i) => {
        const idx = from + i;
        const state = states[idx];
        const p = stageProgress(stage);
        const last = i === visible.length - 1;
        const inner = (
          <>
            <span className="relative flex flex-col items-center self-stretch">
              <span
                className={cn(
                  'z-[1] grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-transform group-hover:scale-105',
                  state === 'completed' && 'bg-primary text-primary-fg',
                  state === 'in_progress' && 'border-2 border-primary bg-surface text-primary-text',
                  state === 'available' && 'border-2 border-primary/40 bg-surface text-primary-text',
                  state === 'locked' && 'bg-surface-3 text-fg-subtle',
                )}
                aria-hidden
              >
                {state === 'completed' ? <Check className="size-4" strokeWidth={3} /> : idx + 1}
              </span>
              {!last && <span className={cn('w-0.5 flex-1', state === 'completed' ? 'bg-primary/60' : 'bg-border')} aria-hidden />}
            </span>
            <span className={cn('min-w-0 flex-1', !last && 'pb-5')}>
              <span className="flex items-start justify-between gap-2 pt-1">
                <span className={cn('text-sm font-semibold', state === 'locked' ? 'text-fg-muted' : 'text-fg')}>
                  <span className="sr-only">Stage {idx + 1}: </span>
                  {idx + 1}. {stage.title}
                </span>
                <StageBadge state={state} />
              </span>
              {state === 'in_progress' && (
                <span className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
                  <span className="h-1 w-24 overflow-hidden rounded-full bg-surface-3"><span className="block h-full rounded-full bg-info" style={{ width: `${p.percent}%` }} /></span>
                  {p.done}/{p.total} topics
                </span>
              )}
            </span>
          </>
        );
        const cls = cn('group flex w-full gap-3 rounded-xl text-left outline-offset-4', selectedId === stage.id && 'bg-primary-soft/50');
        return (
          <li key={stage.id}>
            {onSelect ? (
              <button className={cls} onClick={() => onSelect(stage.id)} aria-pressed={selectedId === stage.id}>{inner}</button>
            ) : (
              <Link to={`/roadmap/${roadmap.id}?stage=${stage.id}`} className={cls}>{inner}</Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
