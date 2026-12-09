import { lazy, Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Wordmark } from '@/components/Logo';
import { useStore } from '@/store';
import { router } from './router';
import { useThemeSync } from './theme';

const Onboarding = lazy(() => import('@/features/onboarding/Onboarding'));

function Splash() {
  return (
    <div className="grid min-h-dvh place-items-center" aria-busy="true" aria-label="Loading Cairn">
      <div className="animate-pulse">
        <Wordmark />
      </div>
    </div>
  );
}

export function App() {
  useThemeSync();
  const hydrated = useStore((s) => s.hydrated);
  const onboarded = useStore((s) => s.profile.onboarded);
  if (!hydrated) return <Splash />;
  const isShowcase = location.hash.startsWith('#/showcase');
  return (
    <TooltipProvider>
      {onboarded || isShowcase ? (
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
      ) : (
        <Suspense fallback={<Splash />}>
          <Onboarding />
        </Suspense>
      )}
    </TooltipProvider>
  );
}
