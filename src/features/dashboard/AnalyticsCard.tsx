import { format } from 'date-fns';
import { TrendingUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartTooltip, axisProps, gridProps } from '@/components/charts/ChartTooltip';
import { Card, CardHeader } from '@/components/ui/card';
import { Select } from '@/components/ui/input';
import { useToday } from '@/hooks/useToday';
import { addDaysKey, fromKey, weekStartKey } from '@/lib/date';
import { dailySeries, weeklySeries } from '@/lib/progress';
import { useStore } from '@/store';

type Range = 'week' | 'last-week' | '30' | '12w';

export function AnalyticsCard() {
  const today = useToday();
  const sessions = useStore((s) => s.sessions);
  const [range, setRange] = useState<Range>('week');
  const data = useMemo(() => {
    if (range === '12w') return weeklySeries(sessions, today, 12).map((w) => ({ label: format(fromKey(w.week), 'MMM d'), hours: +(w.minutes / 60).toFixed(1) }));
    const ws = weekStartKey(today);
    const [from, to] = range === 'week' ? [ws, addDaysKey(ws, 6)] : range === 'last-week' ? [addDaysKey(ws, -7), addDaysKey(ws, -1)] : [addDaysKey(today, -29), today];
    return dailySeries(sessions, from, to).map((d) => ({ label: format(fromKey(d.date), range === '30' ? 'MMM d' : 'EEE'), hours: d.date > today ? null : +(d.minutes / 60).toFixed(2) }));
  }, [sessions, today, range]);
  const total = data.reduce((a, b) => a + (b.hours ?? 0), 0);
  const summary = `Total ${total.toFixed(1)} hours; peak ${Math.max(0, ...data.map((d) => d.hours ?? 0)).toFixed(1)} hours.`;
  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Learning Analytics"
        subtitle={`${total.toFixed(1)} h total`}
        icon={<span className="sr-only"><TrendingUp /></span>}
        action={
          <Select aria-label="Chart range" value={range} onChange={(e) => setRange(e.target.value as Range)} className="h-8 text-xs">
            <option value="week">This Week</option>
            <option value="last-week">Last Week</option>
            <option value="30">Last 30 days</option>
            <option value="12w">12 weeks</option>
          </Select>
        }
      />
      <div className="h-64 min-h-64 flex-1 px-2 pb-4 pt-4" role="img" aria-label={`Line chart of study hours per ${range === '12w' ? 'week' : 'day'}. ${summary}`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="hoursFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity={0.25} />
                <stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="label" {...axisProps} interval="preserveStartEnd" minTickGap={12} />
            <YAxis {...axisProps} width={44} allowDecimals={false} tickFormatter={(v) => `${v}h`} />
            <Tooltip cursor={{ stroke: 'rgb(var(--border-strong))', strokeDasharray: '3 3' }} content={<ChartTooltip format={(v) => `${v.toFixed(1)} h`} />} />
            <Area type="monotone" dataKey="hours" name="Hours" stroke="rgb(var(--primary))" strokeWidth={2} fill="url(#hoursFill)" dot={range === 'week' || range === 'last-week' ? { r: 3.5, fill: 'rgb(var(--surface))', stroke: 'rgb(var(--primary))', strokeWidth: 2 } : false} activeDot={{ r: 5, stroke: 'rgb(var(--surface))', strokeWidth: 2 }} connectNulls={false} animationDuration={800} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
