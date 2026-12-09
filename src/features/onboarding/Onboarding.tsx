import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Database, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Logomark } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { DynamicIcon } from '@/components/ui/icon';
import { Field, Input } from '@/components/ui/input';
import { bundledRoadmaps } from '@/data/roadmaps';
import { celebrate } from '@/lib/celebrate';
import { buildDemoData } from '@/lib/seed';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';

const avatars = ['🦉', '🦊', '🐼', '🐧', '🦄', '🐙', '🌱', '🚀', '🧠', '⚡'];
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const windows = [
  { id: 'morning', label: 'Mornings', range: { start: '07:00', end: '09:00' } },
  { id: 'afternoon', label: 'Afternoons', range: { start: '13:00', end: '17:00' } },
  { id: 'evening', label: 'Evenings', range: { start: '19:00', end: '22:00' } },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🦉');
  const [hours, setHours] = useState(8);
  const [studyDays, setStudyDays] = useState([1, 2, 3, 4, 5, 6]);
  const [win, setWin] = useState<string[]>(['evening']);
  const [picked, setPicked] = useState<string[]>(['frontend-react']);
  const steps = ['Welcome', 'Rhythm', 'Roadmaps', 'Start'];

  const finish = (demo: boolean) => {
    const store = useStore.getState();
    const profilePatch = {
      name: name.trim() || 'Learner',
      avatar,
      weeklyHourGoal: hours,
      studyDays,
      studyWindows: windows.filter((w) => win.includes(w.id)).map((w) => w.range),
      onboarded: true,
    };
    if (demo) {
      const data = buildDemoData(new Date(), profilePatch.name);
      store.replaceData({ ...data, profile: { ...data.profile, ...profilePatch, studyWindows: data.profile.studyWindows } });
    } else {
      const roadmaps = bundledRoadmaps.filter((r) => picked.includes(r.id)).map((r) => ({ ...r, active: true, createdAt: new Date().toISOString() }));
      store.patchData({ roadmaps });
      store.updateProfile(profilePatch);
    }
    celebrate('small');
  };

  const canNext = step !== 0 || name.trim().length > 0;
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-bg px-4 py-10">
      <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -right-24 size-[28rem] rounded-full bg-accent/10 blur-3xl" aria-hidden />
      <main className="card relative w-full max-w-xl p-6 sm:p-10">
        <div className="mb-8 flex items-center justify-between">
          <Logomark className="size-10" />
          <ol className="flex items-center gap-1.5" aria-label="Onboarding progress">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined} className={cn('h-1.5 rounded-full transition-all duration-slow', i === step ? 'w-8 bg-primary' : i < step ? 'w-4 bg-primary/50' : 'w-4 bg-surface-3')}>
                <span className="sr-only">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {step === 0 && (
              <section>
                <h1 className="text-3xl font-extrabold">Welcome to Cairn</h1>
                <p className="mt-2 text-fg-muted">
                  Hikers stack stones — cairns — to mark the way for the next person. Cairn does the same for your learning: a clear roadmap, a daily plan, and visible progress.
                </p>
                <Field label="What should we call you?" htmlFor="ob-name" className="mt-8">
                  <Input id="ob-name" autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Your first name" maxLength={40} onKeyDown={(e) => e.key === 'Enter' && canNext && setStep(1)} />
                </Field>
                <fieldset className="mt-5">
                  <legend className="mb-2 text-xs font-semibold">Pick a study buddy</legend>
                  <div className="flex flex-wrap gap-2">
                    {avatars.map((a) => (
                      <button key={a} type="button" onClick={() => setAvatar(a)} aria-pressed={avatar === a} aria-label={`Avatar ${a}`} className={cn('grid size-11 place-items-center rounded-xl border text-xl transition-all hover:-translate-y-0.5', avatar === a ? 'border-primary bg-primary-soft ring-4 ring-primary/15' : 'border-border bg-surface')}>
                        {a}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </section>
            )}
            {step === 1 && (
              <section>
                <h1 className="text-2xl font-extrabold">Find your rhythm</h1>
                <p className="mt-2 text-fg-muted">The planner uses this to schedule sessions that actually fit your life. You can change it anytime.</p>
                <div className="mt-6">
                  <label htmlFor="ob-hours" className="flex items-center justify-between text-xs font-semibold">
                    Weekly study goal <span className="font-display text-lg text-primary-text">{hours} h</span>
                  </label>
                  <input id="ob-hours" type="range" min={2} max={30} value={hours} onChange={(e) => setHours(+e.target.value)} className="mt-2 w-full accent-[rgb(var(--primary))]" />
                  <p className="mt-1 text-xs text-fg-muted">≈ {Math.round((hours * 60) / Math.max(1, studyDays.length))} minutes per study day</p>
                </div>
                <fieldset className="mt-6">
                  <legend className="mb-2 text-xs font-semibold">Study days</legend>
                  <div className="grid grid-cols-7 gap-1.5">
                    {days.map((d, i) => {
                      const on = studyDays.includes(i);
                      return (
                        <button key={d} type="button" aria-pressed={on} onClick={() => setStudyDays(on ? studyDays.filter((x) => x !== i) : [...studyDays, i].sort())} className={cn('h-10 rounded-xl border text-xs font-semibold transition-colors', on ? 'border-primary bg-primary text-primary-fg' : 'border-border text-fg-muted hover:border-border-strong')}>
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <fieldset className="mt-6">
                  <legend className="mb-2 text-xs font-semibold">When do you focus best?</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {windows.map((w) => {
                      const on = win.includes(w.id);
                      return (
                        <button key={w.id} type="button" aria-pressed={on} onClick={() => setWin(on ? win.filter((x) => x !== w.id) : [...win, w.id])} className={cn('rounded-xl border p-3 text-left transition-colors', on ? 'border-primary bg-primary-soft' : 'border-border hover:border-border-strong')}>
                          <span className="block text-sm font-semibold">{w.label}</span>
                          <span className="text-xs text-fg-muted">{w.range.start}–{w.range.end}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </section>
            )}
            {step === 2 && (
              <section>
                <h1 className="text-2xl font-extrabold">Choose your first trail</h1>
                <p className="mt-2 text-fg-muted">Pick one or more curated roadmaps. You can add, remove or build your own later.</p>
                <div className="scrollbar-thin mt-5 grid max-h-[46vh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                  {bundledRoadmaps.map((r) => {
                    const on = picked.includes(r.id);
                    return (
                      <button key={r.id} type="button" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== r.id) : [...picked, r.id])} className={cn('flex items-center gap-3 rounded-xl border p-3 text-left transition-all', on ? 'border-primary bg-primary-soft' : 'border-border hover:border-border-strong')}>
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg text-white" style={{ background: r.color }}>
                          <DynamicIcon name={r.icon} className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{r.title}</span>
                          <span className="text-xs text-fg-muted">{r.stages.length} stages</span>
                        </span>
                        {on && <Check className="size-4 text-primary-text" aria-hidden />}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
            {step === 3 && (
              <section>
                <h1 className="text-2xl font-extrabold">You’re all set{name ? `, ${name.trim()}` : ''}! 🎉</h1>
                <p className="mt-2 text-fg-muted">How would you like to begin?</p>
                <div className="mt-6 grid gap-3">
                  <button onClick={() => finish(true)} className="group flex items-start gap-4 rounded-2xl border border-primary/40 bg-primary-soft p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-fg"><Database className="size-5" /></span>
                    <span>
                      <span className="block font-semibold">Load demo data</span>
                      <span className="text-sm text-fg-muted">Explore with 3 months of realistic study history, two active roadmaps, courses, goals and flashcards.</span>
                    </span>
                  </button>
                  <button onClick={() => finish(false)} className="group flex items-start gap-4 rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-lift">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text"><Sparkles className="size-5" /></span>
                    <span>
                      <span className="block font-semibold">Start fresh</span>
                      <span className="text-sm text-fg-muted">Begin with a clean slate and the {picked.length || 'no'} roadmap{picked.length === 1 ? '' : 's'} you picked.</span>
                    </span>
                  </button>
                </div>
                <p className="mt-4 text-xs text-fg-subtle">Everything is stored privately on this device. No account, no tracking.</p>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="mt-8 flex items-center justify-between">
          <Button variant="ghost" onClick={() => setStep(step - 1)} disabled={step === 0} className={cn(step === 0 && 'invisible')}>
            <ArrowLeft /> Back
          </Button>
          {step < 3 && (
            <Button onClick={() => setStep(step + 1)} disabled={!canNext}>
              Continue <ArrowRight />
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
