import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { plans } from '@/lib/content';
import { clsx } from '@/lib/utils';

const comparisonRows = [
  { feature: 'AI Career Assessment', free: true, pro: true, campus: true },
  { feature: 'Personalized roadmap', free: 'Basic', pro: 'Full', campus: 'Full + custom' },
  { feature: 'AI Skill Gap Analysis', free: false, pro: true, campus: true },
  { feature: 'AI Resume Builder + ATS', free: false, pro: true, campus: true },
  { feature: 'AI Mock Interviews', free: false, pro: '10 / month', campus: 'Unlimited' },
  { feature: 'Project recommendations', free: false, pro: true, campus: true },
  { feature: 'Coding tracker', free: '1 platform', pro: 'All platforms', campus: 'All platforms' },
  { feature: 'AI Mentor chatbot', free: 'Limited', pro: 'Priority 24/7', campus: 'Priority 24/7' },
  { feature: 'Internship recommendations', free: false, pro: true, campus: true },
  { feature: 'Institutional dashboard', free: false, pro: false, campus: true },
  { feature: 'Dedicated career coach', free: false, pro: false, campus: true },
];

function renderCell(val: boolean | string) {
  if (val === true) return <Check className="mx-auto h-5 w-5 text-accent-500" />;
  if (val === false) return <span className="text-ink-300">—</span>;
  return <span className="text-sm font-medium text-ink-700">{val}</span>;
}

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-12 sm:pt-40">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Badge tone="brand" dot className="mx-auto mb-5"><Sparkles className="h-3.5 w-3.5" /> Simple, transparent pricing</Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">
            Plans that grow <span className="text-gradient">with your ambition</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-600">
            Start free forever. Upgrade when you need mock interviews, the resume builder and
            unlimited AI mentorship.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white/70 p-1.5 ring-1 ring-ink-200 backdrop-blur">
            <button
              onClick={() => setAnnual(false)}
              className={clsx('rounded-lg px-4 py-2 text-sm font-semibold transition-all', !annual ? 'bg-gradient-brand text-white shadow-soft' : 'text-ink-600')}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={clsx('rounded-lg px-4 py-2 text-sm font-semibold transition-all', annual ? 'bg-gradient-brand text-white shadow-soft' : 'text-ink-600')}
            >
              Annual <span className="ml-1 rounded-full bg-accent-100 px-2 py-0.5 text-xs text-accent-700">Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan, i) => {
              const priceNum = parseInt(plan.price.replace(/[^0-9]/g, ''), 10) || 0;
              const displayPrice = annual && priceNum > 0 ? Math.round(priceNum * 0.8) : plan.price;
              return (
                <Reveal key={plan.name} delay={i * 80}>
                  <Card
                    className={clsx(
                      'relative flex h-full flex-col p-8',
                      plan.highlighted && 'border-brand-300 shadow-glow ring-2 ring-brand-200 lg:scale-[1.03]',
                    )}
                  >
                    {plan.highlighted && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge tone="brand" className="shadow-glow"><Star className="h-3 w-3" /> Most popular</Badge>
                      </span>
                    )}
                    <h3 className="font-display text-xl font-bold text-ink-900">{plan.name}</h3>
                    <p className="mt-1.5 text-sm text-ink-500">{plan.tagline}</p>
                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="font-display text-4xl font-extrabold text-ink-900">{displayPrice}</span>
                      <span className="text-sm text-ink-400">/ {plan.period}</span>
                    </div>
                    <Link to="/register" className="mt-6">
                      <Button fullWidth variant={plan.highlighted ? 'primary' : 'outline'} rightIcon={<ArrowRight className="h-4 w-4" />}>
                        {plan.cta}
                      </Button>
                    </Link>
                    <ul className="mt-7 space-y-3.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-ink-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" /> {f}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading center eyebrow="Compare plans" title="Every feature, side by side" />
          <Card className="mt-10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-100 bg-ink-50/60">
                    <th className="p-4 text-left font-display font-bold text-ink-900">Feature</th>
                    <th className="p-4 text-center font-display font-bold text-ink-900">Free</th>
                    <th className="p-4 text-center font-display font-bold text-brand-700">Pro</th>
                    <th className="p-4 text-center font-display font-bold text-ink-900">Campus</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.feature} className={clsx(i % 2 === 0 ? 'bg-white' : 'bg-ink-50/40', 'border-b border-ink-100 last:border-0')}>
                      <td className="p-4 text-left font-medium text-ink-700">{row.feature}</td>
                      <td className="p-4 text-center">{renderCell(row.free)}</td>
                      <td className="p-4 text-center bg-brand-50/30">{renderCell(row.pro)}</td>
                      <td className="p-4 text-center">{renderCell(row.campus)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ-ish CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-10 text-center sm:p-14">
            <div className="absolute inset-0 bg-grid-dark opacity-40" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                Still deciding? Start free.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-ink-300">
                You can use the career assessment and coding tracker forever, at no cost. Upgrade
                only when you're ready.
              </p>
              <Link to="/register" className="mt-8 inline-block">
                <Button variant="white" size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Create free account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
