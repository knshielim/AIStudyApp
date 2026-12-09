import * as D from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import { BookOpen, Download, FileText, GalleryVerticalEnd, Keyboard, Map, Moon, Plus, Sparkles, Target, Timer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore, pickData } from '@/store';
import { buildExport, download } from '@/lib/transfer';
import { toggleTheme } from './theme';
import { navItems } from './nav';
import { useUI } from './uiStore';
import { todayKey } from '@/lib/date';

const itemCls =
  'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fg data-[selected=true]:bg-primary-soft data-[selected=true]:text-primary-text [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-fg-subtle data-[selected=true]:[&_svg]:text-primary-text';
const groupCls = '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-2xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-fg-subtle';

export function CommandPalette() {
  const open = useUI((s) => s.palette);
  const setOpen = useUI((s) => s.setPalette);
  const navigate = useNavigate();
  const roadmaps = useStore((s) => s.roadmaps);
  const courses = useStore((s) => s.courses);
  const notes = useStore((s) => s.notes);
  const decks = useStore((s) => s.decks);
  const goals = useStore((s) => s.goals);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 0);
  };
  const go = (to: string) => run(() => navigate(to));

  return (
    <D.Root open={open} onOpenChange={setOpen}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-modal bg-n-900/40 backdrop-blur-[2px] animate-fade-in" />
        <D.Content className="fixed left-1/2 top-[12vh] z-modal w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-card border border-border bg-surface shadow-pop animate-scale-in" aria-describedby={undefined}>
          <D.Title className="sr-only">Command palette</D.Title>
          <Command label="Command palette" loop>
            <Command.Input autoFocus placeholder="Type a command or search…" className="h-14 w-full border-b border-border bg-transparent px-5 text-[15px] text-fg outline-none placeholder:text-fg-subtle" />
            <Command.List className="scrollbar-thin max-h-[60vh] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-8 text-center text-sm text-fg-muted">No matches. Try “plan”, “react” or “theme”.</Command.Empty>
              <Command.Group heading="Quick actions" className={groupCls}>
                <Command.Item className={itemCls} onSelect={() => run(() => useUI.getState().setPlanner(true))} keywords={['ai', 'generate', 'schedule']}>
                  <Sparkles /> Generate my study plan
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => go('/focus')} keywords={['pomodoro']}>
                  <Timer /> Start a focus session
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => run(() => useUI.getState().setQuickLog(true))} keywords={['log', 'manual', 'session', 'add']}>
                  <Plus /> Log study time
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => go('/notes?new=1')}>
                  <FileText /> New note
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => go('/goals?new=1')}>
                  <Target /> New goal
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => go('/flashcards')} keywords={['review', 'due']}>
                  <GalleryVerticalEnd /> Review due flashcards
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => run(toggleTheme)} keywords={['dark', 'light', 'mode']}>
                  <Moon /> Toggle dark mode
                </Command.Item>
                <Command.Item
                  className={itemCls}
                  onSelect={() => run(() => download(`cairn-export-${todayKey()}.json`, JSON.stringify(buildExport(pickData(useStore.getState())), null, 2)))}
                  keywords={['backup', 'json']}
                >
                  <Download /> Export all data
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => run(() => useUI.getState().setShortcuts(true))} keywords={['help', 'keys']}>
                  <Keyboard /> Keyboard shortcuts
                </Command.Item>
              </Command.Group>
              <Command.Group heading="Go to" className={groupCls}>
                {navItems.map((n) => (
                  <Command.Item key={n.to} className={itemCls} onSelect={() => go(n.to)} keywords={n.keywords?.split(' ')}>
                    <n.icon /> {n.label}
                  </Command.Item>
                ))}
                <Command.Item className={itemCls} onSelect={() => go('/design')} keywords={['tokens', 'colors', 'components']}>
                  <Sparkles /> Design system
                </Command.Item>
                <Command.Item className={itemCls} onSelect={() => go('/showcase')} keywords={['share', 'portfolio']}>
                  <Sparkles /> Showcase page
                </Command.Item>
              </Command.Group>
              {roadmaps.length > 0 && (
                <Command.Group heading="Topics" className={groupCls}>
                  {roadmaps.flatMap((r) =>
                    r.stages.flatMap((s) =>
                      s.topics.map((t) => (
                        <Command.Item key={t.id} value={`${t.title} ${r.title} ${t.id}`} className={itemCls} onSelect={() => go(`/roadmap/${r.id}?topic=${t.id}`)}>
                          <Map /> <span className="truncate">{t.title}</span>
                          <span className="ml-auto truncate text-xs text-fg-subtle">{r.title}</span>
                        </Command.Item>
                      )),
                    ),
                  )}
                </Command.Group>
              )}
              {(courses.length > 0 || notes.length > 0 || decks.length > 0 || goals.length > 0) && (
                <Command.Group heading="Your stuff" className={groupCls}>
                  {courses.map((c) => (
                    <Command.Item key={c.id} value={`${c.title} course ${c.id}`} className={itemCls} onSelect={() => go(`/courses/${c.id}`)}>
                      <BookOpen /> {c.title}
                    </Command.Item>
                  ))}
                  {notes.map((n) => (
                    <Command.Item key={n.id} value={`${n.title} note ${n.tags.join(' ')} ${n.id}`} className={itemCls} onSelect={() => go(`/notes?id=${n.id}`)}>
                      <FileText /> {n.title}
                    </Command.Item>
                  ))}
                  {decks.map((d) => (
                    <Command.Item key={d.id} value={`${d.title} deck ${d.id}`} className={itemCls} onSelect={() => go(`/flashcards/${d.id}`)}>
                      <GalleryVerticalEnd /> {d.title}
                    </Command.Item>
                  ))}
                  {goals.map((g) => (
                    <Command.Item key={g.id} value={`${g.title} goal ${g.id}`} className={itemCls} onSelect={() => go('/goals')}>
                      <Target /> {g.title}
                    </Command.Item>
                  ))}
                </Command.Group>
              )}
            </Command.List>
          </Command>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
