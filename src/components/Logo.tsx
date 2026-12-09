import { cn } from '@/lib/utils';

export function Logomark({ className, title = 'Cairn' }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('size-8', className)} role="img" aria-label={title}>
      <defs>
        <linearGradient id="cairn-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgb(var(--primary-strong))" stopOpacity="0.85" />
          <stop offset="0.0001" stopColor="#6d5efc" />
          <stop offset="1" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <rect width="64" height="64" rx="16" fill="url(#cairn-mark)" opacity="0.35" />
      <rect x="13" y="40" width="38" height="11" rx="5.5" fill="#fff" />
      <rect x="18.5" y="28.5" width="27" height="10" rx="5" fill="#fff" fillOpacity=".86" transform="rotate(-5 32 33.5)" />
      <rect x="24.5" y="16.5" width="15" height="10" rx="5" fill="#fbbf24" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Logomark />
      <span className="font-display text-[22px] font-extrabold tracking-tight text-fg">cairn</span>
    </span>
  );
}
