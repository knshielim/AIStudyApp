import { cn } from '@/lib/utils';

export type Mood = 'happy' | 'excited' | 'sleepy' | 'worried' | 'calm';

/** "Pebble" — Cairn's original study-buddy mascot: a friendly little stone. */
export function Mascot({ mood = 'happy', className, label }: { mood?: Mood; className?: string; label?: string }) {
  const eyes =
    mood === 'sleepy' ? (
      <g stroke="#1f1b4d" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M22 33 q4 3 8 0" />
        <path d="M38 33 q4 3 8 0" />
      </g>
    ) : mood === 'excited' ? (
      <g stroke="#1f1b4d" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M22 34 q4 -6 8 0" />
        <path d="M38 34 q4 -6 8 0" />
      </g>
    ) : (
      <g fill="#1f1b4d">
        <circle cx="26" cy="32" r="3" />
        <circle cx="42" cy="32" r="3" />
        <circle cx="27" cy="31" r="1" fill="#fff" />
        <circle cx="43" cy="31" r="1" fill="#fff" />
      </g>
    );
  const mouth =
    mood === 'worried' ? <path d="M29 44 q5 -4 10 0" stroke="#1f1b4d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    : mood === 'sleepy' ? <ellipse cx="34" cy="43" rx="2.5" ry="2" fill="#1f1b4d" />
    : mood === 'calm' ? <path d="M30 42 h8" stroke="#1f1b4d" strokeWidth="2.4" strokeLinecap="round" />
    : <path d="M28 40 q6 7 12 0" stroke="#1f1b4d" strokeWidth="2.4" fill={mood === 'excited' ? '#ff8fa3' : 'none'} strokeLinecap="round" />;
  return (
    <svg viewBox="0 0 68 64" className={cn('size-12', mood === 'excited' && 'animate-float', className)} role="img" aria-label={label ?? `Pebble the study buddy looks ${mood}`}>
      <ellipse cx="34" cy="58" rx="20" ry="4" fill="rgb(var(--fg) / 0.08)" />
      <path d="M8 36 C8 18 20 8 35 8 C51 8 61 19 60 36 C59 50 48 56 34 56 C19 56 8 50 8 36 Z" fill="#c7c3ff" />
      <path d="M14 30 C16 18 26 12 36 12 C30 16 22 22 20 34 Z" fill="#fff" opacity=".45" />
      <circle cx="20" cy="40" r="3.5" fill="#ff9fb2" opacity=".55" />
      <circle cx="48" cy="40" r="3.5" fill="#ff9fb2" opacity=".55" />
      {eyes}
      {mouth}
      <rect x="27" y="2" width="14" height="8" rx="4" fill="#fbbf24" />
      {mood === 'sleepy' && <text x="54" y="16" fontSize="10" fill="rgb(var(--fg-subtle))" fontWeight="700">z</text>}
    </svg>
  );
}
