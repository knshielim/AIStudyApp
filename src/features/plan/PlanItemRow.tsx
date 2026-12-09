import { MoreHorizontal, Play, Trash2, CalendarClock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Checkbox } from '@/components/ui/checkbox';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/dropdown';
import { toast, undoable } from '@/components/ui/toast';
import { Tooltip } from '@/components/ui/tooltip';
import { useTimer } from '@/features/focus/timerStore';
import { addDaysKey, formatMinutes } from '@/lib/date';
import { t } from '@/lib/i18n/en';
import type { PlanItem } from '@/lib/schema';
import { cn } from '@/lib/utils';
import { restoreChanged, snapshot, useStore } from '@/store';

export const typeTone: Record<PlanItem['type'], string> = {
  learn: 'bg-primary',
  practice: 'bg-success',
  review: 'bg-accent',
  project: 'bg-info',
};

export function togglePlanWithFeedback(item: PlanItem) {
  const before = snapshot();
  useStore.getState().togglePlanItem(item.id);
  if (!item.done)
    toast({ tone: 'success', title: `Nice! ${formatMinutes(item.minutes)} logged`, description: item.title, action: { label: 'Undo', onClick: () => restoreChanged(before) } });
}

export function PlanItemRow({ item, compact, showDate }: { item: PlanItem; compact?: boolean; showDate?: boolean }) {
  const navigate = useNavigate();
  const startTimer = useTimer((s) => s.start);
  const work = useStore((s) => s.profile.pomodoro.work);
  const id = `plan-${item.id}`;
  return (
    <li className={cn('group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-2', compact && 'py-2')}>
      <Checkbox id={id} checked={item.done} onCheckedChange={() => togglePlanWithFeedback(item)} aria-describedby={`${id}-meta`} />
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer">
        <span className={cn('block truncate text-sm font-semibold text-fg transition-colors', item.done && 'text-fg-subtle line-through decoration-fg-subtle/60')}>{item.title}</span>
        <span id={`${id}-meta`} className="flex items-center gap-1.5 text-xs text-fg-muted">
          <span className={cn('size-1.5 rounded-full', typeTone[item.type])} aria-hidden />
          {showDate && <span>{item.date} ·</span>}
          {item.start && <span className="tabular-nums">{item.start} ·</span>}
          {formatMinutes(item.minutes)} · {t.types[item.type]}
        </span>
      </label>
      {!item.done && (
        <Tooltip content="Start focus session">
          <button
            className="grid size-8 shrink-0 place-items-center rounded-lg text-fg-subtle opacity-100 transition-all hover:bg-primary-soft hover:text-primary-text sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            aria-label={`Start focus session for ${item.title}`}
            onClick={() => {
              startTimer(Math.min(item.minutes, work), 'work', { title: item.title, type: item.type, topicId: item.topicId, roadmapId: item.roadmapId, courseId: item.courseId, lessonId: item.lessonId, planItemId: item.id, skill: item.skill });
              navigate('/focus');
            }}
          >
            <Play className="size-4" />
          </button>
        </Tooltip>
      )}
      <Menu>
        <MenuTrigger asChild>
          <button className="grid size-8 shrink-0 place-items-center rounded-lg text-fg-subtle hover:bg-surface-3 hover:text-fg" aria-label={`More actions for ${item.title}`}>
            <MoreHorizontal className="size-4" />
          </button>
        </MenuTrigger>
        <MenuContent>
          {!item.done && (
            <MenuItem onSelect={() => undoable('Moved to tomorrow', () => useStore.getState().update('plan', item.id, { date: addDaysKey(item.date, 1) }))}>
              <CalendarClock /> Move to next day
            </MenuItem>
          )}
          <MenuItem danger onSelect={() => undoable('Plan item removed', () => useStore.getState().remove('plan', item.id))}>
            <Trash2 /> Remove
          </MenuItem>
        </MenuContent>
      </Menu>
    </li>
  );
}
