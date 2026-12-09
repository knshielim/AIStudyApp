/** Fire a tasteful confetti burst (lazy-loaded; skipped for reduced motion). */
export async function celebrate(intensity: 'small' | 'big' = 'small') {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const { default: confetti } = await import('canvas-confetti');
  const colors = ['#5046e5', '#8b7cff', '#fbbf24', '#34d399', '#f472b6'];
  if (intensity === 'small') {
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 }, colors, disableForReducedMotion: true });
  } else {
    const end = Date.now() + 900;
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }
}
