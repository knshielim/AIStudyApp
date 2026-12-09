import {
  Atom, BookOpen, BookOpenCheck, Brain, Braces, Binary, Calendar, CalendarCheck, CalendarHeart, ClipboardCheck, Clock, Cloud, Code2,
  Database, Flag, Flame, FlameKindling, Footprints, GalleryVerticalEnd, GraduationCap, Layers, Layout, ListChecks, Map, Milestone,
  Moon, Mountain, MountainSnow, NotebookPen, Palette, PenLine, Rocket, Route, Server, Smartphone, Snowflake, Sparkles, Sprout,
  Sunrise, Target, Trophy, Zap, Terminal, Globe, Cpu, Youtube, Monitor, type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  atom: Atom, book: BookOpen, 'book-open': BookOpen, 'book-open-check': BookOpenCheck, brain: Brain, braces: Braces, binary: Binary,
  calendar: Calendar, 'calendar-check': CalendarCheck, 'calendar-heart': CalendarHeart, 'clipboard-check': ClipboardCheck, clock: Clock,
  cloud: Cloud, 'code-2': Code2, code: Code2, database: Database, flag: Flag, flame: Flame, 'flame-kindling': FlameKindling,
  footprints: Footprints, 'gallery-vertical-end': GalleryVerticalEnd, 'graduation-cap': GraduationCap, layers: Layers, layout: Layout,
  'list-checks': ListChecks, map: Map, milestone: Milestone, moon: Moon, mountain: Mountain, 'mountain-snow': MountainSnow,
  'notebook-pen': NotebookPen, palette: Palette, 'pen-line': PenLine, rocket: Rocket, route: Route, server: Server, smartphone: Smartphone,
  snowflake: Snowflake, sparkles: Sparkles, sprout: Sprout, sunrise: Sunrise, target: Target, trophy: Trophy, zap: Zap, terminal: Terminal,
  globe: Globe, cpu: Cpu, youtube: Youtube, monitor: Monitor,
};

export const iconNames = Object.keys(map);

export function DynamicIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = (name && map[name]) || BookOpen;
  return <Icon className={className} aria-hidden />;
}
