import { seededRandom } from '../id';
import type { Card, Note } from '../schema';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  source: string;
  explanation?: string;
}

function shuffle<T>(xs: T[], rand: () => number) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const clean = (s: string) => s.replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim();
const short = (s: string, n = 140) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/** Extract term/definition pairs from markdown notes ("- **Term** — definition" or "Term: definition"). */
export function notePairs(notes: Pick<Note, 'title' | 'content'>[]) {
  const pairs: { term: string; def: string; source: string }[] = [];
  for (const n of notes) {
    for (const raw of n.content.split('\n')) {
      const line = raw.replace(/^\s*[-*+]\s+(\[.\]\s+)?/, '').trim();
      const m = line.match(/^\*{0,2}`?([^*`:—–]{2,40}?)`?\*{0,2}\s*(?::|—|–| - )\s+(.{12,220})$/);
      if (m && !/^https?/.test(m[1])) pairs.push({ term: clean(m[1]), def: clean(m[2]), source: n.title });
    }
  }
  return pairs;
}

/** Multiple-choice quiz from flashcards and notes. Distractors come from the same pool. */
export function buildQuiz(cards: Pick<Card, 'id' | 'front' | 'back' | 'deckId'>[], notes: Pick<Note, 'title' | 'content'>[], count = 8, seed = Date.now()): QuizQuestion[] {
  const rand = seededRandom(seed);
  const pool: { prompt: string; answer: string; source: string; group: string }[] = [
    ...cards.map((c) => ({ prompt: clean(c.front), answer: short(clean(c.back)), source: 'Flashcards', group: c.deckId })),
    ...notePairs(notes).map((p) => ({ prompt: `What best describes “${p.term}”?`, answer: short(p.def), source: p.source, group: p.source })),
  ].filter((x) => x.prompt && x.answer);
  if (pool.length < 4) return [];
  return shuffle(pool, rand)
    .slice(0, count)
    .map((q, i) => {
      const sameGroup = pool.filter((p) => p.group === q.group && p.answer !== q.answer);
      const others = pool.filter((p) => p.group !== q.group && p.answer !== q.answer);
      const distractors = [...shuffle(sameGroup, rand), ...shuffle(others, rand)]
        .map((p) => p.answer)
        .filter((a, idx, arr) => arr.indexOf(a) === idx)
        .slice(0, 3);
      const options = shuffle([q.answer, ...distractors], rand);
      return { id: `q${i}`, prompt: q.prompt, options, answer: options.indexOf(q.answer), source: q.source };
    });
}
