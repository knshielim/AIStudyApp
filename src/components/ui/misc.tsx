import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const chipTones = {
  primary: 'bg-primary-soft text-primary-text',
  accent: 'bg-accent-soft text-accent-text',
  success: 'bg-success-soft text-success-text',
  info: 'bg-info-soft text-info-text',
  danger: 'bg-danger-soft text-danger-text',
  warning: 'bg-warning-soft text-warning-text',
  neutral: 'bg-surface-3 text-fg-muted',
} as const;
export type ChipTone = keyof typeof chipTones;

export function IconChip({ tone = 'primary', children, size = 'md', className }: { tone?: ChipTone; children: ReactNode; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const s = { sm: 'size-8 [&_svg]:size-4 rounded-lg', md: 'size-10 [&_svg]:size-5', lg: 'size-12 [&_svg]:size-6' }[size];
  return <span className={cn('chip-icon', chipTones[tone], s, className)} aria-hidden>{children}</span>;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} aria-hidden />;
}

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return <kbd className={cn('inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-surface-2 px-1.5 font-mono text-[10px] font-semibold text-fg-muted', className)}>{children}</kbd>;
}

export function PageHeader({ title, description, actions, eyebrow }: { title: ReactNode; description?: ReactNode; actions?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary-text">{eyebrow}</div>}
        <h1 className="text-2xl font-extrabold text-fg sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-fg-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Stat({ label, value, hint }: { label: ReactNode; value: ReactNode; hint?: ReactNode }) {
  return (
    <div>
      <div className="text-xs font-medium text-fg-muted">{label}</div>
      <div className="mt-0.5 font-display text-xl font-bold text-fg">{value}</div>
      {hint && <div className="text-xs text-fg-subtle">{hint}</div>}
    </div>
  );
}
