import type { CalendarEvent, PlanItem } from './schema';
import { minutesToTime, timeToMinutes } from './date';

const stamp = (date: string, time?: string) => `${date.replace(/-/g, '')}${time ? `T${time.replace(':', '')}00` : ''}`;
const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');
const byDay = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

/** Build an RFC 5545 calendar from plan items and events (floating local times). */
export function buildIcs(plan: PlanItem[], events: CalendarEvent[], now = new Date()): string {
  const dtstamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cairn//Study Planner//EN', 'CALSCALE:GREGORIAN'];
  for (const p of plan) {
    const start = p.start ?? '19:00';
    const end = minutesToTime(timeToMinutes(start) + p.minutes);
    lines.push('BEGIN:VEVENT', `UID:${p.id}@cairn`, `DTSTAMP:${dtstamp}`, `DTSTART:${stamp(p.date, start)}`, `DTEND:${stamp(p.date, end)}`, `SUMMARY:${escape(p.title)}`);
    if (p.reason) lines.push(`DESCRIPTION:${escape(p.reason)}`);
    lines.push('END:VEVENT');
  }
  for (const e of events) {
    lines.push('BEGIN:VEVENT', `UID:${e.id}@cairn`, `DTSTAMP:${dtstamp}`);
    if (e.start) {
      lines.push(`DTSTART:${stamp(e.date, e.start)}`, `DTEND:${stamp(e.date, e.end ?? minutesToTime(timeToMinutes(e.start) + 60))}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${stamp(e.date)}`);
    }
    lines.push(`SUMMARY:${escape(e.title)}`, `CATEGORIES:${e.kind.toUpperCase()}`);
    if (e.repeatWeekdays?.length)
      lines.push(`RRULE:FREQ=WEEKLY;BYDAY=${e.repeatWeekdays.map((d) => byDay[d]).join(',')}${e.until ? `;UNTIL=${stamp(e.until)}` : ''}`);
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
