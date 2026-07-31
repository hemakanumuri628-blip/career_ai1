import { forwardRef, type HTMLAttributes } from 'react';
import { clsx } from '@/lib/utils';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  glass?: boolean;
  hover?: boolean;
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, glass, hover, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={clsx(
        'rounded-2xl',
        glass
          ? 'glass-card'
          : 'bg-white border border-ink-100 shadow-soft',
        hover && 'transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-0.5',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

export function CardHeader({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx('p-6 pb-0', className)} {...rest}>
      {children}
    </div>
  );
}

export function CardBody({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx('p-6', className)} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx('p-6 pt-0', className)} {...rest}>
      {children}
    </div>
  );
}
