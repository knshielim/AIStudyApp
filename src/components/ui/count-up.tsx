import { animate, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

/** Animated number that counts from its previous value to `value`. */
export function CountUp({ value, decimals = 0, suffix = '', className }: { value: number; decimals?: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (v: number) => `${v.toFixed(decimals)}${suffix}`;
    if (reduce) {
      el.textContent = fmt(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = fmt(v)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, decimals, suffix, reduce]);
  return (
    <span ref={ref} className={className} aria-label={`${value.toFixed(decimals)}${suffix}`}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
