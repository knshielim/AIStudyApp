import { Menu as MenuIcon, Moon, Pause, Play, Search, Sun, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logomark } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/misc';
import { Tooltip } from '@/components/ui/tooltip';
import { fmtClock, remainingMs, useTimer } from '@/features/focus/timerStore';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { resolveTheme, toggleTheme } from './theme';
import { useUI } from './uiStore';

function TimerPill() {
  const timer = useTimer();
  const [, force] = useState(0);
  useEffect(() => {
    if (timer.status !== 'running') return;
    const h = setInterval(() => force((x) => x + 1), 1000);
    return () => clearInterval(h);
  }, [timer.status]);
  if (timer.status === 'idle') return null;
  const ms = remainingMs(timer);
  return (
    <div className={cn('flex items-center gap-1 rounded-full border border-border bg-surface py-1 pl-3 pr-1 shadow-xs', timer.mode !== 'work' && 'border-success/40')}>
      <Link to="/focus" className="flex items-center gap-1.5 text-sm font-semibold tabular-nums text-fg" aria-label={`Focus timer ${fmtClock(ms)} remaining`}>
        <Timer className={cn('size-4', timer.mode === 'work' ? 'text-primary' : 'text-success')} aria-hidden />
        {fmtClock(ms)}
      </Link>
      <button
        className="grid size-7 place-items-center rounded-full text-fg-muted hover:bg-surface-2 hover:text-fg"
        onClick={() => (timer.status === 'running' ? timer.pause() : timer.resume())}
        aria-label={timer.status === 'running' ? 'Pause timer' : 'Resume timer'}
      >
        {timer.status === 'running' ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
    </div>
  );
}

export function Topbar() {
  const theme = useStore((s) => s.profile.theme);
  const profile = useStore((s) => s.profile);
  const setPalette = useUI((s) => s.setPalette);
  const setDrawer = useUI((s) => s.setDrawer);
  const navigate = useNavigate();
  const dark = resolveTheme(theme) === 'dark';
  return (
    <header className="sticky top-0 z-nav border-b border-border/60 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-2 px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setDrawer(true)} aria-label="Open navigation">
          <MenuIcon className="!size-5" />
        </Button>
        <Link to="/" className="lg:hidden" aria-label="Cairn home">
          <Logomark className="size-7" />
        </Link>
        <button
          onClick={() => setPalette(true)}
          className="ml-1 flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-fg-subtle shadow-xs transition-colors hover:border-border-strong sm:max-w-sm"
          aria-label="Search or run a command"
        >
          <Search className="size-4 shrink-0" aria-hidden />
          <span className="truncate">Search topics, notes, actions…</span>
          <span className="ml-auto hidden items-center gap-1 sm:flex">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
        <div className="ml-auto flex items-center gap-1.5">
          <TimerPill />
          <Tooltip content={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {dark ? <Sun className="!size-[18px]" /> : <Moon className="!size-[18px]" />}
            </Button>
          </Tooltip>
          <button
            className="hidden size-9 place-items-center rounded-full bg-primary-soft text-lg transition-transform hover:scale-105 sm:grid"
            onClick={() => navigate('/settings')}
            aria-label={`Profile settings for ${profile.name || 'you'}`}
          >
            <span aria-hidden>{profile.avatar}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
