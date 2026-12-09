import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ConfirmHost } from '@/components/ui/confirm';
import { Toaster } from '@/components/ui/toast';
import { CommandPalette } from './CommandPalette';
import { useBadgeWatcher, useStreakGuard, useTimerEngine } from './engines';
import { ErrorBoundary } from './ErrorBoundary';
import { BottomTabs, MobileDrawer } from './MobileNav';
import { PageSkeleton } from './PageSkeleton';
import { ShortcutsDialog, useGlobalShortcuts } from './Shortcuts';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useUI } from './uiStore';

const PlannerDialog = lazy(() => import('@/features/assistant/PlannerDialog'));
const QuickLogDialog = lazy(() => import('@/features/sessions/QuickLogDialog'));

export function Layout() {
  const location = useLocation();
  const drawer = useUI((s) => s.drawer);
  const setDrawer = useUI((s) => s.setDrawer);
  const planner = useUI((s) => s.planner);
  const quickLog = useUI((s) => s.quickLog);
  const reduce = useReducedMotion();
  useGlobalShortcuts();
  useTimerEngine();
  useBadgeWatcher();
  useStreakGuard();

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only z-toast rounded-lg bg-primary px-4 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Sidebar />
      <MobileDrawer open={drawer} onOpenChange={setDrawer} />
      <div className="lg:pl-64">
        <Topbar />
        <main id="main" tabIndex={-1} className="mx-auto max-w-[1600px] px-4 pb-28 pt-6 focus:outline-none sm:px-6 lg:px-8 lg:pb-12">
          <ErrorBoundary resetKey={location.pathname}>
            <Suspense fallback={<PageSkeleton />}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={location.pathname}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.08 } }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
      <BottomTabs />
      <CommandPalette />
      <ShortcutsDialog />
      <ConfirmHost />
      <Suspense fallback={null}>
        {planner && <PlannerDialog />}
        {quickLog && <QuickLogDialog />}
      </Suspense>
      <Toaster />
    </div>
  );
}
