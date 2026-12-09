import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useUI } from '@/app/uiStore';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Field, Input, Select } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';
import { todayKey } from '@/lib/date';
import { t } from '@/lib/i18n/en';
import { sessionTypes } from '@/lib/schema';
import { restoreChanged, snapshot, useStore } from '@/store';

const schema = z.object({
  minutes: z.coerce.number().int().min(1, 'At least 1 minute').max(600, 'That’s more than 10 hours!'),
  date: z.string().min(1),
  time: z.string().min(1),
  type: z.enum(sessionTypes),
  link: z.string().optional(),
  focus: z.coerce.number().min(1).max(5),
  title: z.string().max(120).optional(),
});
type Form = z.infer<typeof schema>;

export default function QuickLogDialog() {
  const open = useUI((s) => s.quickLog);
  const setOpen = useUI((s) => s.setQuickLog);
  const roadmaps = useStore((s) => s.roadmaps.filter((r) => r.active));
  const courses = useStore((s) => s.courses);
  const now = new Date();
  const { register, handleSubmit, formState } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { minutes: 30, date: todayKey(), time: `${String(Math.max(0, now.getHours() - 1)).padStart(2, '0')}:00`, type: 'learn', focus: 4 },
  });
  const onSubmit = (v: Form) => {
    const before = snapshot();
    const [kind, id] = (v.link ?? '').split(':');
    const topic = kind === 'topic' ? roadmaps.flatMap((r) => r.stages.flatMap((s) => s.topics.map((tp) => ({ r, tp })))).find((x) => x.tp.id === id) : undefined;
    const course = kind === 'course' ? courses.find((c) => c.id === id) : undefined;
    useStore.getState().logSession({
      minutes: v.minutes,
      start: new Date(`${v.date}T${v.time}:00`).toISOString(),
      type: v.type,
      source: 'manual',
      focusRating: v.focus,
      title: v.title || topic?.tp.title || course?.title || 'Study session',
      topicId: topic?.tp.id,
      roadmapId: topic?.r.id,
      courseId: course?.id,
    });
    setOpen(false);
    toast({ tone: 'success', title: `${v.minutes} minutes logged`, description: 'Every stone counts.', action: { label: 'Undo', onClick: () => restoreChanged(before) } });
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        title="Log study time"
        description="Studied away from Cairn? Add it here so your stats stay honest."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" form="quicklog">Log session</Button>
          </>
        }
      >
        <form id="quicklog" onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Minutes" htmlFor="ql-min" error={formState.errors.minutes?.message}>
            <Input id="ql-min" type="number" inputMode="numeric" {...register('minutes')} aria-invalid={!!formState.errors.minutes} />
          </Field>
          <Field label="Type" htmlFor="ql-type">
            <Select id="ql-type" {...register('type')}>
              {sessionTypes.map((s) => (
                <option key={s} value={s}>{t.typeVerb[s]} — {t.types[s]}</option>
              ))}
            </Select>
          </Field>
          <Field label="Date" htmlFor="ql-date">
            <Input id="ql-date" type="date" max={todayKey()} {...register('date')} />
          </Field>
          <Field label="Start time" htmlFor="ql-time">
            <Input id="ql-time" type="time" {...register('time')} />
          </Field>
          <Field label="What did you study?" htmlFor="ql-link" className="sm:col-span-2">
            <Select id="ql-link" {...register('link')}>
              <option value="">General study</option>
              {roadmaps.map((r) => (
                <optgroup key={r.id} label={r.title}>
                  {r.stages.flatMap((s) => s.topics).filter((tp) => tp.status !== 'done').slice(0, 12).map((tp) => (
                    <option key={tp.id} value={`topic:${tp.id}`}>{tp.title}</option>
                  ))}
                </optgroup>
              ))}
              {courses.length > 0 && (
                <optgroup label="Courses">
                  {courses.map((c) => (
                    <option key={c.id} value={`course:${c.id}`}>{c.title}</option>
                  ))}
                </optgroup>
              )}
            </Select>
          </Field>
          <Field label="Note (optional)" htmlFor="ql-title" className="sm:col-span-2">
            <Input id="ql-title" placeholder="e.g. Read the hooks chapter" {...register('title')} />
          </Field>
          <Field label="How focused were you?" htmlFor="ql-focus" className="sm:col-span-2" hint="1 = distracted · 5 = deep flow">
            <input id="ql-focus" type="range" min={1} max={5} step={1} {...register('focus')} className="w-full accent-[rgb(var(--primary))]" />
          </Field>
        </form>
      </DialogContent>
    </Dialog>
  );
}
