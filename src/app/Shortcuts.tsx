import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Kbd } from '@/components/ui/misc';
import { toggleTheme } from './theme';
import { useUI } from './uiStore';

const shortcuts: [string[], string][] = [
  [['⌘/Ctrl', 'K'], 'Open command palette'],
  [['?'], 'Show keyboard shortcuts'],
  [['g', 'd'], 'Go to Dashboard'],
  [['g', 'r'], 'Go to Roadmap'],
  [['g', 'c'], 'Go to Calendar'],
  [['g', 'p'], 'Go to Progress'],
  [['g', 'f'], 'Go to Flashcards'],
  [['g', 'n'], 'Go to Notes'],
  [['g', 't'], 'Go to Focus timer'],
  [['g', 'a'], 'Go to AI Assistant'],
  [['g', 's'], 'Go to Settings'],
  [['p'], 'Generate a study plan'],
  [['l'], 'Log study time'],
  [['t'], 'Toggle dark mode'],
  [['Space'], 'Flip flashcard (in review)'],
  [['1', '–', '4'], 'Rate flashcard (in review)'],
];

const goMap: Record<string, string> = { d: '/', r: '/roadmap', c: '/calendar', p: '/progress', f: '/flashcards', n: '/notes', t: '/focus', a: '/assistant', s: '/settings', g: '/goals' };

function isTyping(e: KeyboardEvent) {
  const el = e.target as HTMLElement | null;
  return !!el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));
}

export function useGlobalShortcuts() {
  const navigate = useNavigate();
  useEffect(() => {
    let pendingG = 0;
    const onKey = (e: KeyboardEvent) => {
      const ui = useUI.getState();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        ui.setPalette(!ui.palette);
        return;
      }
      if (isTyping(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (pendingG && Date.now() - pendingG < 1200) {
        pendingG = 0;
        const to = goMap[e.key];
        if (to) {
          e.preventDefault();
          navigate(to);
        }
        return;
      }
      if (e.key === 'g') pendingG = Date.now();
      else if (e.key === '?') ui.setShortcuts(true);
      else if (e.key === 'p') ui.setPlanner(true);
      else if (e.key === 'l') ui.setQuickLog(true);
      else if (e.key === 't') toggleTheme();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);
}

export function ShortcutsDialog() {
  const open = useUI((s) => s.shortcuts);
  const setOpen = useUI((s) => s.setShortcuts);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent title="Keyboard shortcuts" description="Move around Cairn without touching the mouse.">
        <ul className="divide-y divide-border">
          {shortcuts.map(([keys, label]) => (
            <li key={label} className="flex items-center justify-between py-2.5 text-sm">
              <span className="text-fg">{label}</span>
              <span className="flex items-center gap-1">
                {keys.map((k, i) => (k === '–' ? <span key={i} className="text-fg-subtle">–</span> : <Kbd key={i}>{k}</Kbd>))}
              </span>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
