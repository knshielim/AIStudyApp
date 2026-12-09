import { addDaysKey } from './date';
import type { Card } from './schema';

/** 1 = Again, 2 = Hard, 3 = Good, 4 = Easy (maps to SM-2 quality 1/3/4/5). */
export type Rating = 1 | 2 | 3 | 4;

export const ratingLabels: Record<Rating, string> = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' };

const qualityFor: Record<Rating, number> = { 1: 1, 2: 3, 3: 4, 4: 5 };

/** Classic SuperMemo-2 with Anki-style rating buttons. Pure: returns the next card state. */
export function reviewCard<T extends Pick<Card, 'ease' | 'interval' | 'reps' | 'lapses' | 'due'>>(
  card: T,
  rating: Rating,
  today: string,
): T {
  const q = qualityFor[rating];
  let { ease, interval, reps, lapses } = card;
  if (q < 3) {
    reps = 0;
    interval = 1;
    lapses += 1;
  } else {
    reps += 1;
    if (reps === 1) interval = rating === 4 ? 3 : 1;
    else if (reps === 2) interval = rating === 4 ? 8 : 6;
    else interval = Math.round(interval * ease * (rating === 2 ? 0.8 : rating === 4 ? 1.3 : 1));
  }
  ease = Math.max(1.3, +(ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(3));
  interval = Math.max(1, Math.min(interval, 365));
  return { ...card, ease, interval, reps, lapses, due: addDaysKey(today, interval) };
}

/** Preview the interval each button would produce (for button labels). */
export function previewIntervals(card: Pick<Card, 'ease' | 'interval' | 'reps' | 'lapses' | 'due'>, today: string) {
  return ([1, 2, 3, 4] as Rating[]).map((r) => reviewCard(card, r, today).interval);
}

export function isDue(card: Pick<Card, 'due'>, today: string) {
  return card.due <= today;
}

/** Mastery: cards with interval ≥ 21 days are considered "mature". */
export function deckStats(cards: Pick<Card, 'due' | 'interval' | 'reps'>[], today: string) {
  const due = cards.filter((c) => isDue(c, today)).length;
  const fresh = cards.filter((c) => c.reps === 0).length;
  const mature = cards.filter((c) => c.interval >= 21).length;
  const learning = cards.length - fresh - mature;
  return { total: cards.length, due, fresh, mature, learning, mastery: cards.length ? Math.round((mature / cards.length) * 100) : 0 };
}
