import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input, Textarea, Select } from '@/components/ui/Input';

type FormState = {
  name: string;
  email: string;
  subject: string;
  audience: string;
  message: string;
};

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  audience: 'student',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!form.subject.trim()) next.subject = 'Please add a subject';
    if (form.message.trim().length < 10) next.message = 'Message should be at least 10 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // No backend required for this demo; we surface a success state.
    setSubmitted(true);
    setForm(initialForm);
  };

  const contactCards = [
    { icon: Mail, label: 'Email us', value: 'hello@careerpilot.ai', href: 'mailto:hello@careerpilot.ai' },
    { icon: Phone, label: 'Call us', value: '+91 80 4567 8900', href: 'tel:+918045678900' },
    { icon: MapPin, label: 'Visit us', value: 'Bengaluru, India', href: '#' },
    { icon: Clock, label: 'Support hours', value: 'Mon–Fri, 9 AM – 7 PM IST', href: '#' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-12 sm:pt-40">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Badge tone="brand" dot className="mx-auto mb-5"><MessageSquare className="h-3.5 w-3.5" /> We'd love to hear from you</Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">
            Let's talk about your <span className="text-gradient">career journey</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-600">
            Questions about features, pricing, institutional partnerships or just want to say
            hello? Our team typically replies within one business day.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((c) => (
              <Card key={c.label} hover className="p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
                  <c.icon className="h-6 w-6" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-400">{c.label}</p>
                <a href={c.href} className="mt-1 block text-sm font-bold text-ink-900 hover:text-brand-700">{c.value}</a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Form + info */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            {/* Form */}
            <Card glass className="p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-success-100 text-success-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-ink-900">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-ink-600">
                    Thanks for reaching out. Our team will get back to you within one business day.
                  </p>
                  <Button className="mt-6" variant="outline" onClick={() => setSubmitted(false)}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-ink-900">Send us a message</h2>
                  <p className="mt-2 text-sm text-ink-500">Fill in the form below and we'll be in touch shortly.</p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Input
                        id="name"
                        label="Full name"
                        placeholder="Aarav Sharma"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        error={errors.name}
                      />
                      <Input
                        id="email"
                        type="email"
                        label="Email address"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        error={errors.email}
                      />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Select
                        id="audience"
                        label="I am a"
                        value={form.audience}
                        onChange={(e) => update('audience', e.target.value)}
                      >
                        <option value="student">Engineering student</option>
                        <option value="graduate">Recent graduate</option>
                        <option value="college">College / Placement cell</option>
                        <option value="recruiter">Recruiter / Employer</option>
                        <option value="other">Other</option>
                      </Select>
                      <Input
                        id="subject"
                        label="Subject"
                        placeholder="How can we help?"
                        value={form.subject}
                        onChange={(e) => update('subject', e.target.value)}
                        error={errors.subject}
                      />
                    </div>
                    <Textarea
                      id="message"
                      label="Message"
                      placeholder="Tell us a bit more about what you need…"
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      error={errors.message}
                    />
                    <Button type="submit" size="lg" fullWidth leftIcon={<Send className="h-4 w-4" />}>
                      Send message
                    </Button>
                  </form>
                </>
              )}
            </Card>

            {/* Info */}
            <div className="space-y-6">
              <Card className="p-7">
                <h3 className="font-display text-lg font-bold text-ink-900">For students</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Stuck on which plan to pick or how the roadmap works? Reach out — we're happy to
                  guide you. You can also explore our <a href="/features" className="font-semibold text-brand-700 hover:underline">features page</a>.
                </p>
              </Card>
              <Card className="p-7">
                <h3 className="font-display text-lg font-bold text-ink-900">For colleges</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Bring CareerPilot to your campus with cohort analytics, custom skill tracks and
                  a dedicated career coach. Select "College / Placement cell" above and we'll set
                  up a demo.
                </p>
              </Card>
              <Card className="p-7">
                <h3 className="font-display text-lg font-bold text-ink-900">For recruiters</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Hire placement-ready talent backed by verified skill scores and interview
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
