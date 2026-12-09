import {
  addDays,
  differenceInCalendarDays,
  format,
  parseISO,
  startOfWeek,
  isValid,
} from 'date-fns';

/** Local calendar day key, yyyy-MM-dd. */
export function dayKey(d: Date | string = new Date()): string {
  const date = typeof d === 'string' ? parseISO(d) : d;
  return format(date, 'yyyy-MM-dd');
}

export function fromKey(key: string): Date {
  return parseISO(key);
}

export function todayKey(now: Date = new Date()) {
  return dayKey(now);
}

export function addDaysKey(key: string, n: number) {
  return dayKey(addDays(fromKey(key), n));
}

export function diffDays(a: string, b: string) {
  return differenceInCalendarDays(fromKey(a), fromKey(b));
}

/** Monday-based week start. */
export function weekStartKey(d: Date | string = new Date()) {
  const date = typeof d === 'string' ? fromKey(d) : d;
  return dayKey(startOfWeek(date, { weekStartsOn: 1 }));
}

export function weekDays(startKey: string) {
  return Array.from({ length: 7 }, (_, i) => addDaysKey(startKey, i));
}

export function rangeKeys(fromKeyStr: string, toKeyStr: string) {
  const out: string[] = [];
  const n = diffDays(toKeyStr, fromKeyStr);
  for (let i = 0; i <= n; i++) out.push(addDaysKey(fromKeyStr, i));
  return out;
}

export function timeToMinutes(t: string) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(min: number) {
  const m = Math.max(0, Math.min(24 * 60 - 1, Math.round(min)));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

export function formatMinutes(min: number) {
  const m = Math.round(min);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

export function formatHours(min: number, digits = 1) {
  const h = min / 60;
  return Number.isInteger(h) ? `${h}` : h.toFixed(digits);
}

export function safeDate(s?: string) {
  if (!s) return undefined;
  const d = parseISO(s);
  return isValid(d) ? d : undefined;
}

export function greeting(now: Date = new Date()) {
  const h = now.getHours();
  if (h < 5) return 'Burning the midnight oil';
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}
