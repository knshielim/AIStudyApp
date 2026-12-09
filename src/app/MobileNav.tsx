import * as D from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { mobileTabs, navItems } from './nav';
import { SidebarContent } from './Sidebar';

export function MobileDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-overlay bg-n-900/40 backdrop-blur-[2px] animate-fade-in lg:hidden" />
        <D.Content className="fixed inset-y-0 left-0 z-modal w-[min(300px,85vw)] border-r border-border bg-surface shadow-pop focus:outline-none data-[state=open]:animate-[slide-in_.25s_cubic-bezier(.22,1,.36,1)] lg:hidden" aria-describedby={undefined}>
          <D.Title className="sr-only">Navigation</D.Title>
          <D.Close className="absolute right-3 top-6 rounded-lg p-2 text-fg-muted hover:bg-surface-2" aria-label="Close navigation">
            <X className="size-5" />
          </D.Close>
          <SidebarContent onNavigate={() => onOpenChange(false)} />
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

export function BottomTabs() {
  const tabs = mobileTabs.map((to) => navItems.find((i) => i.to === to)!);
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-nav border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {tabs.map(({ to, icon: Icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn('flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold text-fg-subtle transition-colors', isActive && 'text-primary-text')
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cn('grid h-7 w-12 place-items-center rounded-full transition-colors', isActive && 'bg-primary-soft')}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="max-w-full truncate px-1">{label.replace('My ', '').replace('AI ', '')}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
