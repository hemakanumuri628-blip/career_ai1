import { Link } from 'react-router-dom';
import { Home as HomeIcon, Compass } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-mesh px-4">
      <div className="text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-brand text-white shadow-glow animate-float">
          <Compass className="h-10 w-10" />
        </span>
        <p className="mt-8 font-display text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink-900">Page not found</h1>
        <p className="mx-auto mt-3 max-w-sm text-ink-500">
          The page you're looking for drifted off course. Let's get you back on track.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button leftIcon={<HomeIcon className="h-4 w-4" />}>Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
