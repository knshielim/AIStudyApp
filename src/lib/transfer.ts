import { DataSchema, ExportSchema, SCHEMA_VERSION, type AppData, type ExportFile } from './schema';
import { migrate } from './storage';

export function buildExport(data: AppData, now = new Date()): ExportFile {
  return { app: 'cairn', version: SCHEMA_VERSION, exportedAt: now.toISOString(), data };
}

export type ImportResult =
  | { ok: true; data: AppData; summary: Record<string, number>; exportedAt?: string }
  | { ok: false; error: string };

/** Parse + migrate + validate an export file. Accepts a bare data object too. */
export function parseImport(text: string): ImportResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: 'That file is not valid JSON.' };
  }
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'The file is empty or not an object.' };
  const obj = raw as Record<string, unknown>;
  const isWrapped = obj.app === 'cairn' && typeof obj.data === 'object';
  if (isWrapped && typeof obj.version === 'number' && obj.version > SCHEMA_VERSION)
    return { ok: false, error: `This file was made by a newer version of Cairn (v${obj.version}). Please update the app first.` };
  const version = isWrapped && typeof obj.version === 'number' ? obj.version : SCHEMA_VERSION;
  const migrated = migrate(isWrapped ? obj.data : obj, version);
  const res = DataSchema.safeParse(migrated);
  if (!res.success) {
    const issue = res.error.issues[0];
    return { ok: false, error: `Validation failed at “${issue.path.join('.') || 'root'}”: ${issue.message}` };
  }
  const d = res.data;
  return {
    ok: true,
    data: d,
    exportedAt: isWrapped ? String(obj.exportedAt ?? '') : undefined,
    summary: {
      roadmaps: d.roadmaps.length,
      courses: d.courses.length,
      sessions: d.sessions.length,
      'plan items': d.plan.length,
      goals: d.goals.length,
      notes: d.notes.length,
      flashcards: d.cards.length,
      projects: d.projects.length,
    },
  };
}

export function validateExport(file: unknown) {
  return ExportSchema.safeParse(file).success;
}

export function toCsv(rows: Record<string, unknown>[]): string {
  if (!rows.length) return '';
  const headers = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = v === undefined || v === null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(','), ...rows.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n');
}

export function download(filename: string, content: string | Blob, type = 'application/json') {
  const blob = typeof content === 'string' ? new Blob([content], { type }) : content;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
