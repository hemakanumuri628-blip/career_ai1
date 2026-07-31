import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes, type ReactNode } from 'react';
import { clsx } from '@/lib/utils';

const baseField =
  'w-full rounded-xl border border-ink-200 bg-white/80 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-all duration-200 focus-ring focus:border-brand-400 focus:bg-white';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, error, hint, leftIcon, rightSlot, id, ...rest },
  ref,
) {
  return (
    <label className="block" htmlFor={id}>
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      )}
      <span className="relative block">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          className={clsx(
            baseField,
            leftIcon ? 'pl-11' : '',
            rightSlot ? 'pr-11' : '',
            error && 'border-error-300 focus:border-error-400 focus:ring-error-300',
            className,
          )}
          aria-invalid={!!error}
          {...rest}
        />
        {rightSlot && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2">{rightSlot}</span>
        )}
      </span>
      {error ? (
        <span className="mt-1.5 block text-xs font-medium text-error-600">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-ink-400">{hint}</span>
      ) : null}
    </label>
  );
});

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, label, error, hint, id, ...rest },
  ref,
) {
  return (
    <label className="block" htmlFor={id}>
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      )}
      <textarea
        ref={ref}
        id={id}
        className={clsx(baseField, 'min-h-[120px] resize-y', error && 'border-error-300', className)}
        aria-invalid={!!error}
        {...rest}
      />
      {error ? (
        <span className="mt-1.5 block text-xs font-medium text-error-600">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-ink-400">{hint}</span>
      ) : null}
    </label>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, label, error, hint, id, children, ...rest },
  ref,
) {
  return (
    <label className="block" htmlFor={id}>
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      )}
      <select
        ref={ref}
        id={id}
        className={clsx(baseField, 'appearance-none bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10', className)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23636f86' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")",
        }}
        aria-invalid={!!error}
        {...rest}
      >
        {children}
      </select>
      {error ? (
        <span className="mt-1.5 block text-xs font-medium text-error-600">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-ink-400">{hint}</span>
      ) : null}
    </label>
  );
});
