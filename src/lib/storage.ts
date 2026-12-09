import { del, get, set } from 'idb-keyval';
import type { StateStorage } from 'zustand/middleware';
import { DataSchema, SCHEMA_VERSION, type AppData } from './schema';

export const STORAGE_KEY = 'cairn:data';

/** IndexedDB-backed storage for zustand/persist, with a localStorage fallback. */
export const idbStorage: StateStorage = {
  async getItem(name) {
    try {
      return (await get<string>(name)) ?? null;
    } catch {
      return safeLocal()?.getItem(name) ?? null;
    }
  },
  async setItem(name, value) {
    try {
      await set(name, value);
    } catch {
      safeLocal()?.setItem(name, value);
    }
  },
  async removeItem(name) {
    try {
      await del(name);
    } catch {
      safeLocal()?.removeItem(name);
    }
  },
};

function safeLocal() {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

type Migration = (data: Record<string, unknown>) => Record<string, unknown>;

/**
 * Ordered migrations: `migrations[n]` upgrades data from version n to n+1.
 * Add a new entry (and bump SCHEMA_VERSION) whenever the persisted shape changes.
 */
export const migrations: Record<number, Migration> = {
  // v0 → v1: early prototypes had no journal/weekly reviews/frozen days.
  0: (d) => ({ journal: [], weeklyReviews: [], frozenDays: [], badges: {}, projects: [], ...d }),
};

export function migrate(raw: unknown, fromVersion: number): Record<string, unknown> {
  let data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  for (let v = fromVersion; v < SCHEMA_VERSION; v++) {
    const step = migrations[v];
    if (step) data = step(data);
  }
  return data;
}

export type RepairResult = { data: AppData; repaired: boolean; issues: string[] };

/**
 * Validate persisted data. Collections that fail validation are reduced to the items
 * that individually pass, so one corrupt record never wipes everything.
 */
export function repairData(raw: unknown, fallback: AppData): RepairResult {
  const parsed = DataSchema.safeParse(raw);
  if (parsed.success) return { data: parsed.data, repaired: false, issues: [] };
  const issues: string[] = [];
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = { ...fallback };
  const shape = DataSchema.shape;
  for (const key of Object.keys(shape) as (keyof typeof shape)[]) {
    const fieldSchema = shape[key];
    const value = src[key];
    if (value === undefined) continue;
    const res = fieldSchema.safeParse(value);
    if (res.success) {
      out[key] = res.data;
      continue;
    }
    issues.push(String(key));
    if (Array.isArray(value) && 'element' in fieldSchema) {
      const el = (fieldSchema as unknown as { element: typeof fieldSchema }).element;
      out[key] = value.flatMap((item) => {
        const r = el.safeParse(item);
        return r.success ? [r.data] : [];
      });
    }
  }
  return { data: out as AppData, repaired: true, issues };
}
