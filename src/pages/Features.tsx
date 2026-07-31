import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { features } from '@/lib/content';
import { clsx } from '@/lib/utils';

const workflow = [
  { step: '01', title: 'Assess', description: 'AI career assessment maps your personality, interests and aptitude to the right paths.' },
  { step: '02', title: 'Analyze', description: 'Upload resume, GitHub and LinkedIn. AI finds your skill gaps and weak areas instantly.' },
  { step: '03', title: 'Plan', description: 'Get a personalized month-by-month roadmap tailored to your exact career goal.' },
  { step: '04', title: 'Build', description: 'Take recommended courses, build AI-suggested projects, and craft an ATS-perfect resume.' },
  { step: '05', title: 'Practice', description: 'Mock interviews with voice, coding and HR rounds. Get a confidence score after each.' },
  { step: '06', title: 'Track', description: 'Monitor placement readiness, coding streaks and progress on one live dashboard.' },
];

export function Features() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-16 sm:pt-40">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Badge tone="brand" dot className="mx-auto mb-5"><Sparkles className="h-3.5 w-3.5" /> Twelve AI-powered features</Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">
            One platform. <span className="text-gradient">Your entire career journey.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-600">
            From career assessment to placement day — every tool you need, powered by AI and
            connected into a single personalized experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register">
              <Button size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>Get started free</Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg">See pricing</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="How it works"
            title={<>Six steps from <span className="text-gradient">campus to career</span></>}
            subtitle="A guided path that adapts to you — not the other way around."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((w, i) => (
              <Reveal key={w.step} delay={(i % 3) * 80}>
                <Card hover className="relative h-full overflow-hidden p-6">
                  <span className="absolute -right-2 -top-4 font-display text-7xl font-extrabold text-ink-100">{w.step}</span>
                  <h3 className="relative font-display text-xl font-bold text-ink-900">{w.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-ink-600">{w.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            center
            eyebrow="Feature deep-dive"
            title={<>Every feature, <span className="text-gradient">explained</span></>}
          />
          <div className="mt-14 space-y-6">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 80}>
                <Card hover className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto]">
                  <span className={clsx('grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft', f.accent)}>
                    <f.icon className="h-8 w-8" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink-900">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {f.points.map((p) => (
                        <Badge key={p} tone="neutral" className="bg-ink-50">
                          <Check className="h-3 w-3 text-accent-500" /> {p}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Link to="/register" className="hidden lg:block">
                    <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>Try it</Button>
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 text-center sm:p-14">
            <div className="absolute inset-0 bg-grid-dark opacity-30" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                Ready to put AI to work on your career?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/90">
                Start free today. Upgrade when you're ready for mock interviews and the resume builder.
              </p>
              <Link to="/register" className="mt-8 inline-block">
                <Button variant="white" size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Create your free account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
