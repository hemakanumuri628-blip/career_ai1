import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Play, Sparkles, Star, ChevronDown, Check, Quote,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CountUp } from '@/components/ui/CountUp';
import { Reveal } from '@/components/ui/Reveal';
import { ProgressRing } from '@/components/ui/ProgressRing';
import {
  features, benefits, stats, testimonials, faqs,
} from '@/lib/content';
import { clsx } from '@/lib/utils';

export function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <TrustBar />
      <FeaturesSection />
      <BenefitsSection />
      <StatsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}

/* ------------------------------- HERO ------------------------------- */

function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-grid opacity-50" />
      {/* Floating orbs */}
      <div className="pointer-events-none absolute -left-20 top-40 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-20 top-60 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl animate-float" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Copy */}
          <div className="animate-fade-in-up">
            <Badge tone="brand" dot className="mb-5">
              <Sparkles className="h-3.5 w-3.5" /> AI Career Operating System
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.07] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Navigate your future with{' '}
              <span className="text-gradient">AI-driven</span> career guidance
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              CareerPilot AI empowers engineering students to discover strengths, bridge skill
              gaps and confidently transition from education to meaningful employment — all on
              one personalized platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Start your journey
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg" leftIcon={<Play className="h-4 w-4" />}>
                  See how it works
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-5 text-sm text-ink-500">
              <div className="flex -space-x-2">
                {['A', 'P', 'R', 'S'].map((c, i) => (
                  <span
                    key={c}
                    className={clsx(
                      'grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white ring-2 ring-white',
                      ['bg-brand-500', 'bg-accent-500', 'bg-brand-600', 'bg-accent-600'][i],
                    )}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <span>
                <span className="font-bold text-ink-900">12,000+</span> students already on board
              </span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative animate-fade-in-up animate-delay-200">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      {/* Main dashboard card */}
      <Card glass className="relative z-10 p-6 animate-float-slow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Placement Readiness</p>
            <p className="font-display text-2xl font-extrabold text-ink-900">82%</p>
          </div>
          <Badge tone="success" dot>On track</Badge>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4">
          <ScoreTile label="Skill score" value={78} tone="brand" />
          <ScoreTile label="Resume score" value={91} tone="accent" />
          <ScoreTile label="Interview" value={74} tone="success" />
          <ScoreTile label="Coding" value={66} tone="warning" />
        </div>
        <div className="mt-5 rounded-xl bg-ink-50 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-ink-700">This week's goal</span>
            <span className="font-bold text-brand-700">4 / 5 done</span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-ink-200">
            <div className="h-full w-4/5 rounded-full bg-gradient-brand" />
          </div>
        </div>
      </Card>

      {/* Floating mini cards */}
      <div className="absolute -left-6 top-8 z-20 hidden sm:block">
        <Card glass className="animate-float p-4 pr-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-100 text-brand-700">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-ink-400">AI suggests</p>
              <p className="text-sm font-bold text-ink-900">Learn PyTorch next</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="absolute -right-4 bottom-10 z-20 hidden sm:block">
        <Card glass className="animate-float-slow p-4">
          <div className="flex items-center gap-3">
            <ProgressRing value={120} size={48} strokeWidth={5} label="" tone="accent" />
            <div>
              <p className="text-xs text-ink-400">Coding streak</p>
              <p className="text-sm font-bold text-ink-900">120 days</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ScoreTile({ label, value, tone }: { label: string; value: number; tone: 'brand' | 'accent' | 'success' | 'warning' }) {
  return (
    <div className="rounded-xl bg-white/70 p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-ink-500">{label}</span>
        <span className="text-xs font-bold text-ink-900">{value}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100">
        <div
          className={clsx(
            'h-full rounded-full',
            tone === 'brand' && 'bg-brand-500',
            tone === 'accent' && 'bg-accent-500',
            tone === 'success' && 'bg-success-500',
            tone === 'warning' && 'bg-warning-500',
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

/* ----------------------------- TRUST BAR ----------------------------- */

function TrustBar() {
  const partners = ['NIT Trichy', 'BITS Pilani', 'VIT Vellore', 'COEP Pune', 'IIIT Hyderabad', 'NIT Surathkal'];
  return (
    <section className="border-y border-ink-100 bg-white/60 py-8 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink-400">
          Trusted by students at India's top engineering institutes
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {partners.map((p) => (
            <span key={p} className="font-display text-lg font-bold text-ink-300 transition-colors hover:text-ink-500">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- FEATURES ------------------------------ */

function FeaturesSection() {
  return (
    <section className="py-24" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          center
          eyebrow="Core Features"
          title={<>Everything you need, <span className="text-gradient">intelligently connected</span></>}
          subtitle="Twelve AI-powered features that take you from confused first-year to placement-ready graduate — no juggling five different apps."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <Card hover className="group h-full p-6">
                <div className={clsx('grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-white shadow-soft', f.accent)}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.description}</p>
                <ul className="mt-4 space-y-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-ink-600">
                      <Check className="h-4 w-4 shrink-0 text-accent-500" /> {p}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- BENEFITS ------------------------------ */

function BenefitsSection() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute inset-0 bg-grid-dark opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          center
          light
          eyebrow="Why CareerPilot"
          title={<>Built different. <span className="text-gradient-light">Built for you.</span></>}
          subtitle="Other platforms give you pieces. We connect assessment, learning, practice and tracking into one continuous, personalized journey."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80}>
              <div className="glass-dark h-full rounded-2xl p-6 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-brand shadow-glow">
                  <b.icon className="h-7 w-7 text-white" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{b.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ STATS ------------------------------- */

function StatsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <Card glass className="p-8 text-center">
                <div className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                  <CountUp end={s.value} suffix={s.suffix} prefix={s.prefix} />
                </div>
                <p className="mt-3 text-sm font-medium text-ink-500">{s.label}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- TESTIMONIALS --------------------------- */

function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          center
          eyebrow="Student Stories"
          title={<>Real students. <span className="text-gradient">Real outcomes.</span></>}
          subtitle="From confused first-years to placement-ready graduates — here's what CareerPilot did for them."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 80}>
              <Card hover className="flex h-full flex-col p-6">
                <Quote className="h-8 w-8 text-brand-200" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-700">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-4">
                  <span className={clsx('grid h-11 w-11 place-items-center rounded-full text-sm font-bold text-white', t.tone)}>
                    {t.initial}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900">{t.name}</p>
                    <p className="text-xs text-ink-500">{t.role} · {t.branch}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-warning-400 text-warning-400" />
                    ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- FAQ -------------------------------- */

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          center
          eyebrow="FAQ"
          title="Questions? We've got answers"
          subtitle="Everything you need to know about CareerPilot AI before you get started."
        />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Card key={f.q} className="overflow-hidden">
                <button
                  className="flex w-full items-center justify-between gap-4 p-5 text-left focus-ring rounded-2xl"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-bold text-ink-900">{f.q}</span>
                  <ChevronDown
                    className={clsx('h-5 w-5 shrink-0 text-ink-400 transition-transform duration-300', isOpen && 'rotate-180 text-brand-600')}
                  />
                </button>
                <div className={clsx('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-600">{f.a}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- CTA ------------------------------- */

function CtaSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-10 text-center sm:p-16">
          <div className="absolute inset-0 bg-grid-dark opacity-40" />
          <div className="pointer-events-none absolute -left-10 -top-10 h-60 w-60 rounded-full bg-brand-500/30 blur-3xl animate-float-slow" />
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-60 w-60 rounded-full bg-accent-500/30 blur-3xl animate-float" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Your dream career starts with one step
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-ink-300">
              Join 12,000+ engineering students using AI to navigate from campus to career.
              Free to start. No credit card required.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/register">
                <Button variant="white" size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Create free account
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                  View pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
