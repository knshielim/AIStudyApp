import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, TriangleAlert, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import { create } from 'zustand';
import { restoreChanged, snapshot } from '@/store';
import { cn } from '@/lib/utils';

export type ToastTone = 'success' | 'info' | 'warning' | 'danger' | 'celebrate';
export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone: ToastTone;
  duration: number;
  action?: { label: string; onClick: () => void };
}

interface ToastState {
  toasts: ToastItem[];
  push: (t: Omit<ToastItem, 'id' | 'tone' | 'duration'> & Partial<Pick<ToastItem, 'tone' | 'duration'>>) => number;
  dismiss: (id: number) => void;
}

let counter = 0;
export const useToasts = create<ToastState>((set) => ({
  toasts: [],
  push: (t) => {
    const id = ++counter;
    set((s) => ({ toasts: [...s.toasts.slice(-3), { tone: 'info', duration: 4500, ...t, id }] }));
    return id;
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export const toast = (t: Parameters<ToastState['push']>[0]) => useToasts.getState().push(t);

/** Run a mutation and offer an Undo that restores the touched collections. */
export function undoable(title: string, mutate: () => void, description?: string) {
  const before = snapshot();
  mutate();
  toast({ title, description, tone: 'info', duration: 6000, action: { label: 'Undo', onClick: () => restoreChanged(before) } });
}

const icons = {
  success: <CheckCircle2 className="text-success" />,
  info: <Info className="text-primary" />,
  warning: <TriangleAlert className="text-warning" />,
  danger: <XCircle className="text-danger" />,
  celebrate: <span className="text-lg leading-none">🎉</span>,
};

function ToastView({ t }: { t: ToastItem }) {
  const dismiss = useToasts((s) => s.dismiss);
  useEffect(() => {
    const h = setTimeout(() => dismiss(t.id), t.duration);
    return () => clearTimeout(h);
  }, [t.id, t.duration, dismiss]);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.15 } }}
      className={cn(
        'pointer-events-auto flex w-full items-start gap-3 rounded-2xl border border-border bg-surface p-3.5 pr-2.5 shadow-pop [&_svg]:size-5',
        t.tone === 'celebrate' && 'border-primary/30 bg-gradient-to-br from-primary-soft to-surface',
      )}
    >
      <div className="mt-0.5 shrink-0">{icons[t.tone]}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-fg">{t.title}</p>
        {t.description && <p className="mt-0.5 text-xs text-fg-muted">{t.description}</p>}
      </div>
      {t.action && (
        <button
          className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold text-primary-text hover:bg-primary-soft"
          onClick={() => {
            t.action!.onClick();
            dismiss(t.id);
          }}
        >
          {t.action.label}
        </button>
      )}
      <button className="shrink-0 rounded-lg p-1 text-fg-subtle hover:bg-surface-2 hover:text-fg [&_svg]:size-4" aria-label="Dismiss notification" onClick={() => dismiss(t.id)}>
        <X />
      </button>
    </motion.div>
  );
}

export function Toaster() {
  const toasts = useToasts((s) => s.toasts);
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-3 bottom-20 z-toast mx-auto flex max-w-sm flex-col gap-2 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-96 lg:bottom-5"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <ToastView key={t.id} t={t} />
        ))}
      </AnimatePresence>
    </div>
  );
}
