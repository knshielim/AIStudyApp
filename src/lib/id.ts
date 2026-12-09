const alphabet = '0123456789abcdefghijklmnopqrstuvwxyz';

/** Short, collision-resistant id (not cryptographic). */
export function uid(prefix = ''): string {
  let out = '';
  const bytes = new Uint8Array(10);
  (globalThis.crypto ?? { getRandomValues: (b: Uint8Array) => b.map(() => Math.random() * 256) }).getRandomValues(bytes);
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return prefix ? `${prefix}_${out}` : out;
}

/** Deterministic PRNG (mulberry32) — used by the scheduler and the demo-data generator. */
export function seededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
