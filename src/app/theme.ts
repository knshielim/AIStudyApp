import { useEffect } from 'react';
import { useStore } from '@/store';

export function resolveTheme(theme: 'light' | 'dark' | 'system') {
  if (theme !== 'system') return theme;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Keep <html data-theme/data-accent> in sync with the profile (and mirror to localStorage for first paint). */
export function useThemeSync() {
  const theme = useStore((s) => s.profile.theme);
  const accent = useStore((s) => s.profile.accent);
  useEffect(() => {
    const apply = () => {
      const root = document.documentElement;
      const resolved = resolveTheme(theme);
      root.dataset.theme = resolved;
      root.dataset.accent = accent;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#0c0c14' : '#f7f7fb');
      try {
        localStorage.setItem('cairn:theme', JSON.stringify({ theme, accent }));
      } catch {
        /* storage may be unavailable (private mode) */
      }
    };
    apply();
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    mq?.addEventListener?.('change', apply);
    return () => mq?.removeEventListener?.('change', apply);
  }, [theme, accent]);
}

export function toggleTheme() {
  const { profile, updateProfile } = useStore.getState();
  const next = resolveTheme(profile.theme) === 'dark' ? 'light' : 'dark';
  updateProfile({ theme: next });
}
