import { useEffect, useState } from 'react';
import { todayKey } from '@/lib/date';

/** Current day key that updates at midnight (and when the tab regains focus). */
export function useToday() {
  const [today, setToday] = useState(todayKey());
  useEffect(() => {
    const check = () => setToday((prev) => (prev === todayKey() ? prev : todayKey()));
    const h = setInterval(check, 60_000);
    window.addEventListener('focus', check);
    return () => {
      clearInterval(h);
      window.removeEventListener('focus', check);
    };
  }, []);
  return today;
}
