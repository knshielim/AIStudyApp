import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Original inline illustrations — a little cairn landscape in brand colours. */
export function Illustration({ kind = 'cairn', className }: { kind?: 'cairn' | 'stars' | 'book' | 'calendar' | 'cards' | 'target'; className?: string }) {
  return (
    <svg viewBox="0 0 160 110" className={cn('h-24 w-auto', className)} aria-hidden>
      <ellipse cx="80" cy="98" rx="62" ry="8" className="fill-surface-3" />
      <circle cx="128" cy="24" r="10" className="fill-accent/30" />
      <path d="M10 98 L48 52 L70 76 L96 40 L150 98 Z" className="fill-primary/10" />
      {kind === 'cairn' && (
        <g>
          <rect x="56" y="78" width="48" height="14" rx="7" className="fill-primary/70" />
          <rect x="63" y="63" width="34" height="13" rx="6.5" className="fill-primary/50" transform="rotate(-5 80 70)" />
          <rect x="71" y="49" width="18" height="12" rx="6" className="fill-accent" />
        </g>
      )}
      {kind === 'stars' && (
        <g className="fill-primary">
          {[[40, 30], [70, 18], [100, 40], [120, 64], [60, 60]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 2 ? 3 : 4} className="animate-twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
          <path d="M40 30 L70 18 L100 40 L120 64 M70 18 L60 60" className="fill-none stroke-primary/40" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      )}
      {kind === 'book' && (
        <g>
          <path d="M44 50 Q80 40 80 52 V92 Q80 82 44 90 Z" className="fill-primary/60" />
          <path d="M116 50 Q80 40 80 52 V92 Q80 82 116 90 Z" className="fill-primary/35" />
          <rect x="86" y="58" width="22" height="3" rx="1.5" className="fill-surface" />
          <rect x="86" y="66" width="16" height="3" rx="1.5" className="fill-surface" />
        </g>
      )}
      {kind === 'calendar' && (
        <g>
          <rect x="50" y="40" width="60" height="52" rx="8" className="fill-surface stroke-primary/50" strokeWidth="2" />
          <rect x="50" y="40" width="60" height="14" rx="7" className="fill-primary/70" />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={57 + c * 12} y={60 + r * 10} width="7" height="6" rx="2" className={r === 1 && c === 2 ? 'fill-accent' : 'fill-primary/20'} />))}
        </g>
      )}
      {kind === 'cards' && (
        <g>
          <rect x="52" y="44" width="50" height="38" rx="7" className="fill-primary/30" transform="rotate(-10 77 63)" />
          <rect x="60" y="46" width="50" height="38" rx="7" className="fill-surface stroke-primary/60" strokeWidth="2" />
          <text x="85" y="71" textAnchor="middle" className="fill-primary text-[16px] font-bold">?</text>
        </g>
      )}
      {kind === 'target' && (
        <g>
          <circle cx="80" cy="66" r="26" className="fill-primary/15" />
          <circle cx="80" cy="66" r="17" className="fill-primary/30" />
          <circle cx="80" cy="66" r="8" className="fill-primary" />
          <path d="M80 66 L108 38" className="stroke-accent" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function EmptyState({ title, description, action, illustration = 'cairn', className, compact }: { title: string; description?: ReactNode; action?: ReactNode; illustration?: Parameters<typeof Illustration>[0]['kind']; className?: string; compact?: boolean }) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center', compact ? 'py-6' : 'py-12', className)}>
      <Illustration kind={illustration} className={compact ? 'h-16' : 'h-24'} />
      <h3 className="mt-3 text-base font-bold text-fg">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-fg-muted">{description}</p>}
      {action && <div className="mt-4 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}
