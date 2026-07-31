import { clsx } from '@/lib/utils';

type ProgressRingProps = {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  tone?: 'brand' | 'accent' | 'success' | 'warning' | 'error';
  className?: string;
};

const toneColors: Record<NonNullable<ProgressRingProps['tone']>, string> = {
  brand: '#1c6af0',
  accent: '#0bb8a8',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
};

export function ProgressRing({
  value,
  size = 120,
  strokeWidth = 10,
  label,
  sublabel,
  tone = 'brand',
  className,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={clsx('relative inline-grid place-items-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-ink-100"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={toneColors[tone]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-display text-2xl font-extrabold text-ink-900">{Math.round(clamped)}{label ?? '%'}</div>
          {sublabel && <div className="text-[0.65rem] font-medium uppercase tracking-wider text-ink-400">{sublabel}</div>}
        </div>
      </div>
    </div>
  );
}
