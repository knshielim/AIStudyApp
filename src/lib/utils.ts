import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(n: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, n));
}

export function sum(values: number[]) {
  return values.reduce((a, b) => a + b, 0);
}

export function pct(part: number, total: number) {
  return total <= 0 ? 0 : Math.round((part / total) * 100);
}

export function groupBy<T, K extends string | number>(items: T[], key: (t: T) => K) {
  const out = {} as Record<K, T[]>;
  for (const item of items) (out[key(item)] ??= []).push(item);
  return out;
}

export function uniq<T>(items: T[]) {
  return Array.from(new Set(items));
}
