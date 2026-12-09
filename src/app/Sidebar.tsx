import { NavLink } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { Wordmark } from '@/components/Logo';
import { useGamification, useStreak } from '@/hooks/useData';
import { t } from '@/lib/i18n/en';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { navItems, type NavItem } from './nav';

function Item({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-fg-muted transition-colors duration-fast hover:bg-surface-2 hover:text-fg',
          isActive && 'bg-primary-soft text-primary-text hover:bg-primary-soft hover:text-primary-text',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute -left-3 top-2 h-6 w-1 rounded-r-full bg-primary" aria-hidden />}
          <Icon className={cn('size-[18px] shrink-0 transition-transform group-hover:scale-110', isActive ? 'text-primary-text' : 'text-fg-subtle')} aria-hidden />
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

function Group({ label, items, onNavigate }: { label?: string; items: NavItem[]; onNavigate?: () => void }) {
  return (
    <div className="space-y-0.5">
      {label && <div className="px-3 pb-1 pt-4 text-2xs font-bold uppercase tracking-wider text-fg-subtle">{label}</div>}
      {items.map((i) => (
        <Item key={i.to} item={i} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

export function UserCard({ onNavigate }: { onNavigate?: () => void }) {
  const profile = useStore((s) => s.profile);
  const { level, title } = useGamification();
  const streak = useStreak();
  return (
    <NavLink
      to="/achievements"
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-2xl border border-border bg-surface-2 p-3 transition-colors hover:border-border-strong"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-xl" aria-hidden>
        {profile.avatar}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-fg">{profile.name || 'Learner'}</span>
        <span className="block truncate text-xs text-fg-muted">
          Lv {level.level} · {title}
        </span>
        <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-surface-3">
          <span className="block h-full rounded-full bg-primary" style={{ width: `${level.percent}%` }} />
        </span>
      </span>
      {streak.current > 0 && (
        <span className="flex items-center gap-0.5 text-xs font-bold text-accent-text" title={`${streak.current}-day streak`}>
          <Flame className="size-3.5" aria-hidden />
          {streak.current}
        </span>
      )}
    </NavLink>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const by = (g: NavItem['group']) => navItems.filter((i) => i.group === g);
  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-4 pt-6">
        <NavLink to="/" onClick={onNavigate} aria-label="Cairn home">
          <Wordmark />
        </NavLink>
      </div>
      <nav aria-label="Main" className="scrollbar-thin flex-1 overflow-y-auto px-4 pb-4">
        <Group items={by('main')} onNavigate={onNavigate} />
        <Group label={t.groups.practice} items={by('practice')} onNavigate={onNavigate} />
        <Group label={t.groups.grow} items={by('grow')} onNavigate={onNavigate} />
        <Group items={by('system')} onNavigate={onNavigate} />
      </nav>
      <div className="p-4 pt-0">
        <UserCard onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-nav hidden w-64 border-r border-border bg-surface lg:block">
      <SidebarContent />
    </aside>
  );
}
