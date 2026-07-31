import type { ReactNode } from 'react';
import { clsx } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
  className?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center,
  className,
  light,
}: SectionHeadingProps) {
  return (
    <div className={clsx(center && 'mx-auto max-w-2xl text-center', 'max-w-2xl', className)}>
      {eyebrow && (
        <span
          className={clsx(
            'mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ring-1 ring-inset',
            light ? 'bg-white/10 text-accent-300 ring-white/15' : 'bg-brand-50 text-brand-700 ring-brand-200',
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          'font-display text-3xl font-extrabold tracking-tight sm:text-4xl',
          light ? 'text-white' : 'text-ink-900',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={clsx('mt-4 text-base leading-relaxed sm:text-lg', light ? 'text-ink-200' : 'text-ink-500')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
