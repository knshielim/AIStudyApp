import type { Config } from 'tailwindcss';

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: c('bg'),
        surface: { DEFAULT: c('surface'), 2: c('surface-2'), 3: c('surface-3') },
        border: { DEFAULT: c('border'), strong: c('border-strong') },
        fg: { DEFAULT: c('fg'), muted: c('fg-muted'), subtle: c('fg-subtle') },
        primary: {
          DEFAULT: c('primary'),
          fg: c('primary-fg'),
          soft: c('primary-soft'),
          strong: c('primary-strong'),
          text: c('primary-text'),
        },
        accent: { DEFAULT: c('accent'), soft: c('accent-soft'), text: c('accent-text') },
        success: { DEFAULT: c('success'), soft: c('success-soft'), text: c('success-text') },
        warning: { DEFAULT: c('warning'), soft: c('warning-soft'), text: c('warning-text') },
        danger: { DEFAULT: c('danger'), soft: c('danger-soft'), text: c('danger-text') },
        info: { DEFAULT: c('info'), soft: c('info-soft'), text: c('info-text') },
        n: {
          50: c('n-50'), 100: c('n-100'), 200: c('n-200'), 300: c('n-300'), 400: c('n-400'),
          500: c('n-500'), 600: c('n-600'), 700: c('n-700'), 800: c('n-800'), 900: c('n-900'),
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter Variable"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        card: 'var(--radius-card)',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
        pop: 'var(--shadow-pop)',
        ring: '0 0 0 3px rgb(var(--primary) / 0.25)',
      },
      zIndex: { nav: 'var(--z-nav)', overlay: 'var(--z-overlay)', modal: 'var(--z-modal)', toast: 'var(--z-toast)' },
      transitionTimingFunction: { out: 'var(--ease-out)', spring: 'var(--ease-spring)' },
      transitionDuration: { fast: 'var(--dur-fast)', base: 'var(--dur-base)', slow: 'var(--dur-slow)' },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'scale-in': { from: { opacity: '0', transform: 'scale(.96)' }, to: { opacity: '1', transform: 'scale(1)' } },
        twinkle: { '0%,100%': { opacity: '.35' }, '50%': { opacity: '1' } },
        'slide-in': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
        draw: { from: { strokeDashoffset: '16' }, to: { strokeDashoffset: '0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-4px)' } },
      },
      animation: {
        shimmer: 'shimmer 1.4s infinite',
        'fade-in': 'fade-in var(--dur-base) var(--ease-out)',
        'scale-in': 'scale-in var(--dur-base) var(--ease-out)',
        twinkle: 'twinkle 3s ease-in-out infinite',
        draw: 'draw 250ms ease-out',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
