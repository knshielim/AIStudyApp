import type { ReactNode } from 'react';

export const catColors = ['var(--cat-1)', 'var(--cat-2)', 'var(--cat-3)', 'var(--cat-4)', 'var(--cat-5)', 'var(--cat-6)'];
export const axisProps = {
  tick: { fill: 'rgb(var(--fg-subtle))', fontSize: 11 },
  tickLine: false,
  axisLine: false,
} as const;
export const gridProps = { stroke: 'rgb(var(--border))', strokeDasharray: '3 4', vertical: false } as const;

interface Payload {
  value?: number | string;
  name?: string;
  color?: string;
  payload?: Record<string, unknown>;
}

/** Shared tooltip: text in text tokens, a coloured swatch carries identity. */
export function ChartTooltip({ active, payload, label, format, labelFormat }: { active?: boolean; payload?: Payload[]; label?: ReactNode; format?: (v: number, name?: string) => ReactNode; labelFormat?: (l: unknown) => ReactNode }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-surface px-3 py-2 text-xs shadow-pop">
      {label !== undefined && <div className="mb-1 font-semibold text-fg">{labelFormat ? labelFormat(label) : label}</div>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-fg-muted">
          {payload.length > 1 && <span className="size-2 rounded-full" style={{ background: p.color }} aria-hidden />}
          {payload.length > 1 && <span>{p.name}</span>}
          <span className="ml-auto font-semibold tabular-nums text-fg">{format ? format(Number(p.value), p.name) : p.value}</span>
        </div>
      ))}
    </div>
  );
}
