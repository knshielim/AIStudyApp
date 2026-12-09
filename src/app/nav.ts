import {
  BarChart3, BookOpen, Brain, CalendarDays, FolderKanban, GalleryVerticalEnd, LayoutDashboard, Map, Medal, MessageSquareText,
  NotebookPen, PenLine, Settings, Target, Timer, type LucideIcon,
} from 'lucide-react';
import { t } from '@/lib/i18n/en';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  group: 'main' | 'practice' | 'grow' | 'system';
  keywords?: string;
}

export const navItems: NavItem[] = [
  { to: '/', label: t.nav.dashboard, icon: LayoutDashboard, group: 'main', keywords: 'home overview today' },
  { to: '/roadmap', label: t.nav.roadmap, icon: Map, group: 'main', keywords: 'skills path stages tree' },
  { to: '/courses', label: t.nav.courses, icon: BookOpen, group: 'main', keywords: 'udemy coursera lessons modules' },
  { to: '/calendar', label: t.nav.calendar, icon: CalendarDays, group: 'main', keywords: 'schedule week month plan' },
  { to: '/progress', label: t.nav.progress, icon: BarChart3, group: 'main', keywords: 'analytics stats charts heatmap' },
  { to: '/goals', label: t.nav.goals, icon: Target, group: 'main', keywords: 'smart objectives deadline' },
  { to: '/assistant', label: t.nav.assistant, icon: MessageSquareText, group: 'main', keywords: 'ai chat plan generate insights' },
  { to: '/notes', label: t.nav.notes, icon: NotebookPen, group: 'main', keywords: 'markdown writing' },
  { to: '/flashcards', label: t.nav.flashcards, icon: GalleryVerticalEnd, group: 'practice', keywords: 'spaced repetition review decks' },
  { to: '/focus', label: t.nav.focus, icon: Timer, group: 'practice', keywords: 'pomodoro timer garden' },
  { to: '/interview', label: t.nav.interview, icon: Brain, group: 'practice', keywords: 'questions drill quiz' },
  { to: '/projects', label: t.nav.projects, icon: FolderKanban, group: 'grow', keywords: 'portfolio showcase resume' },
  { to: '/journal', label: t.nav.journal, icon: PenLine, group: 'grow', keywords: 'til today i learned weekly review reflection' },
  { to: '/achievements', label: t.nav.achievements, icon: Medal, group: 'grow', keywords: 'badges xp level' },
  { to: '/settings', label: t.nav.settings, icon: Settings, group: 'system', keywords: 'preferences theme export import reset' },
];

export const mobileTabs = ['/', '/roadmap', '/calendar', '/flashcards', '/assistant'];
