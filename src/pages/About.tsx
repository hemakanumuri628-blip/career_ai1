import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart, Users2, Award, TrendingUp, Globe2, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { CountUp } from '@/components/ui/CountUp';

const values = [
  { icon: Target, title: 'Intelligent', description: 'We provide accurate, data-driven guidance — never generic advice.' },
  { icon: Heart, title: 'Supportive', description: 'We encourage and motivate without overwhelming. Progress over pressure.' },
  { icon: Award, title: 'Reliable', description: 'A dependable companion throughout your entire career journey.' },
  { icon: Cpu, title: 'Modern', description: 'Cutting-edge AI that reflects the reality of today’s industry.' },
  { icon: TrendingUp, title: 'Inspirational', description: 'We instill confidence and ambition in every student we touch.' },
  { icon: Globe2, title: 'Approachable', description: 'We make complex career decisions feel manageable and clear.' },
];

const milestones = [
  { year: '2024', title: 'The idea', description: 'Founded after seeing 85% of engineering graduates feel unprepared for placements.' },
  { year: '2024', title: 'First 1,000 students', description: 'Launched our MVP career assessment and onboarded our first cohort across 5 colleges.' },
  { year: '2025', title: 'AI roadmap engine', description: 'Shipped the personalized month-by-month roadmap and skill gap analysis.' },
  { year: '2025', title: '12,000+ students', description: 'Expanded to 20+ institutes with mock interviews, resume builder and coding tracker.' },
];

export function About() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Badge tone="brand" dot className="mx-auto mb-5">Our Story</Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">
            We're building the world's leading{' '}
            <span className="text-gradient">AI Career Operating System</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-600">
            India produces over a million engineering graduates yearly, yet most remain
            underemployed because education and industry expectations don't align. We exist to
            close that gap — one personalized journey at a time.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card glass className="p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-100 text-brand-700">
                <Target className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink-900">Our Mission</h2>
              <p className="mt-3 leading-relaxed text-ink-600">
                To empower every engineering student with personalized AI-driven career guidance,
                enabling them to discover their strengths, bridge skill gaps, and confidently
                transition from education to meaningful employment.
              </p>
            </Card>
            <Card glass className="p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-100 text-accent-700">
                <Eye className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink-900">Our Vision</h2>
              <p className="mt-3 leading-relaxed text-ink-600">
                To become the world's leading AI Career Operating System, transforming how
                students prepare for careers by making personalized guidance accessible,
                intelligent, and lifelong.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="The Problem"
            title={<>A million graduates. <span className="text-gradient">A massive mismatch.</span></>}
            subtitle="Students don't lack talent — they lack structured, personalized guidance to turn that talent into employability."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card className="p-7">
              <h3 className="font-display text-lg font-bold text-error-700">What students face today</h3>
              <ul className="mt-4 space-y-3">
                {[
                  'Not knowing which career path suits them',
                  'Lack of structured career planning',
                  'Learning irrelevant technologies',
                  'Weak resume and portfolio',
                  'Poor interview preparation',
                  'No personalized mentorship',
                  'No visibility into industry requirements',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-error-400" /> {item}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="border-accent-200 bg-accent-50/40 p-7">
              <h3 className="font-display text-lg font-bold text-accent-700">How CareerPilot solves it</h3>
              <ul className="mt-4 space-y-3">
                {[
                  'AI assessment reveals the right career path',
                  'Personalized month-by-month roadmap',
                  'Skill gap analysis targets relevant skills',
                  'ATS-optimized resume builder with scoring',
                  'AI mock interviews with confidence feedback',
                  '24/7 AI mentor for personalized guidance',
                  'Live placement readiness tracking',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" /> {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="Brand Personality"
            title={<>If CareerPilot were a person</>}
            subtitle="Six traits that shape every decision we make and every feature we build."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 80}>
                <Card hover className="h-full p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading center eyebrow="Our Journey" title="From idea to impact" />
          <div className="mt-14 space-y-8">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 60}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-brand text-sm font-bold text-white shadow-glow">
                      {i + 1}
                    </span>
                    {i < milestones.length - 1 && <span className="mt-2 w-px flex-1 bg-ink-200" />}
                  </div>
                  <Card className="mb-2 flex-1 p-6">
                    <Badge tone="brand" className="mb-2">{m.year}</Badge>
                    <h3 className="font-display text-lg font-bold text-ink-900">{m.title}</h3>
                    <p className="mt-2 text-sm text-ink-600">{m.description}</p>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact stats */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { value: 12000, suffix: '+', label: 'Students guided' },
              { value: 20, suffix: '+', label: 'Partner institutes' },
              { value: 78, suffix: '%', label: 'Placement readiness uplift' },
            ].map((s) => (
              <Card key={s.label} glass className="p-8 text-center">
                <div className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                  <CountUp end={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-sm font-medium text-ink-500">{s.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-10 text-center sm:p-14">
            <div className="absolute inset-0 bg-grid-dark opacity-40" />
            <div className="relative">
              <Users2 className="mx-auto h-10 w-10 text-accent-400" />
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Be part of the journey
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-ink-300">
                Whether you're a student, a college, or a recruiter — there's a place for you in
                the CareerPilot ecosystem.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/register">
                  <Button variant="white" size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                    Join as a student
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                    Partner with us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
