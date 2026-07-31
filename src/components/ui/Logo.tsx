import { Link } from 'react-router-dom';
import { Radar } from 'lucide-react';
import { clsx } from '@/lib/utils';

type LogoProps = {
  className?: string;
  variant?: 'default' | 'light';
  showText?: boolean;
  to?: string | null;
};

export function Logo({ className, variant = 'default', showText = true, to = '/' }: LogoProps) {
  const content = (
    <span className={clsx('inline-flex items-center gap-2.5', className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand shadow-glow">
        <Radar className="h-5 w-5 text-white" strokeWidth={2.5} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent-400 ring-2 ring-white animate-pulse-slow" />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={clsx(
              'font-display text-[1.05rem] font-extrabold tracking-tight',
              variant === 'light' ? 'text-white' : 'text-ink-900',
            )}
          >
            CareerPilot
          </span>
          <span
            className={clsx(
              'text-[0.62rem] font-semibold uppercase tracking-[0.22em]',
              variant === 'light' ? 'text-accent-300' : 'text-accent-600',
            )}
          >
            AI
          </span>
        </span>
      )}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className="focus-ring rounded-lg" aria-label="CareerPilot AI home">
        {content}
      </Link>
    );
  }
  return content;
}
