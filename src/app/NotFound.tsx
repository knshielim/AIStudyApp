import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Illustration } from '@/components/ui/empty-state';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <Illustration kind="cairn" className="mx-auto h-32" />
      <p className="mt-6 font-display text-5xl font-extrabold text-primary-text">404</p>
      <h1 className="mt-2 text-xl font-bold">This trail isn’t on the map</h1>
      <p className="mt-2 text-sm text-fg-muted">The page you’re looking for wandered off. Let’s get you back to familiar ground.</p>
      <Button asChild className="mt-6">
        <Link to="/">Back to dashboard</Link>
      </Button>
    </div>
  );
}
