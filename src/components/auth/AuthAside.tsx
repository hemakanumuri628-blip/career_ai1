import { Link } from 'react-router-dom';
import { Radar, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

/**
 * Shared left-side brand panel for auth screens.
 * Hidden on small screens; the form takes full width on mobile.
 */
export function AuthAside({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="relative hidden overflow-hidden bg-gradient-dark lg:flex lg:flex-col lg:justify-between lg:p-12">
      <div className="absolute inset-0 bg-grid-dark opacity-40" />
      <div className="pointer-events-none absolute -left-16 top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-16 bottom-24 h-72 w-72 rounded-full bg-accent-500/25 blur-3xl animate-float" />

      <div className="relative">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand shadow-glow">
            <Radar className="h-5 w-5 text-white" strokeWidth={2.5} />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent-400 ring-2 ring-ink-950 animate-pulse-slow" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold text-white">CareerPilot</span>
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-accent-300">AI</span>
          </span>
        </Link>
      </div>

      <div className="relative">
        <h2 className="font-display text-3xl font-extrabold leading-tight text-white">{title}</h2>
        <p className="mt-3 max-w-sm text-ink-300">{subtitle}</p>

        <ul className="mt-8 space-y-4">
          {[
            { icon: Sparkles, text: 'AI assessment finds your ideal career path' },
            { icon: TrendingUp, text: 'Personalized roadmap to placement readiness' },
            { icon: CheckCircle2, text: '12,000+ students already guided' },
          ].map((item) => (
            <li key={item.text} className="flex items-center gap-3 text-sm text-ink-200">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15">
                <item.icon className="h-4.5 w-4.5 text-accent-300" />
              </span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-ink-500">
        &copy; {new Date().getFullYear()} CareerPilot AI · Navigate Your Future with AI
      </p>
    </div>
  );
}
