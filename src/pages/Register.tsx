import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, AlertCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { AuthAside } from '@/components/auth/AuthAside';
import { clsx } from '@/lib/utils';

const branches = [
  'Computer Science', 'Artificial Intelligence', 'Data Science',
  'Electronics & Communication', 'Information Technology',
  'Mechanical', 'Civil', 'Electrical',
];
const years = ['1st Year', '2nd Year', '3rd Year', 'Final Year', 'Graduate'];

export function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    branch: branches[0],
    year: years[0],
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const pwScore = passwordStrength(form.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.fullName.trim()) return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.fullName, branch: form.branch, year: form.year },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    // Create the profile row so the dashboard isn't empty on first load.
    if (data.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        full_name: form.fullName,
        branch: form.branch,
        year: form.year,
        skills: [],
      });
    }
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside
        title="Start navigating your career today"
        subtitle="Join 12,000+ engineering students using AI to go from campus to placement-ready."
      />
      <div className="flex items-center justify-center bg-mesh px-4 py-12 sm:px-6">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 text-center lg:hidden">
            <Link to="/" className="font-display text-2xl font-extrabold text-ink-900">
              CareerPilot <span className="text-gradient">AI</span>
            </Link>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h1 className="font-display text-2xl font-bold text-ink-900">Create your account</h1>
            <p className="mt-2 text-sm text-ink-500">
              Already have one?{' '}
              <Link to="/login" className="font-semibold text-brand-700 hover:underline">Log in</Link>
            </p>

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-error-50 p-3.5 text-sm text-error-700 ring-1 ring-inset ring-error-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <Input
                id="fullName"
                label="Full name"
                placeholder="Aarav Sharma"
                autoComplete="name"
                leftIcon={<User className="h-4 w-4" />}
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
              />
              <Input
                id="email"
                type="email"
                label="Email address"
                placeholder="you@example.com"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" />}
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
              <Input
                id="password"
                type={showPw ? 'text' : 'password'}
                label="Password"
                placeholder="At least 6 characters"
                autoComplete="new-password"
                leftIcon={<Lock className="h-4 w-4" />}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="grid h-8 w-8 place-items-center rounded-lg text-ink-400 hover:text-ink-700"
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
              />
              {form.password && (
                <div className="-mt-2 space-y-1.5">
                  <div className="flex gap-1">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={clsx(
                          'h-1.5 flex-1 rounded-full transition-colors',
                          i < pwScore.score
                            ? pwScore.score <= 1 ? 'bg-error-500' : pwScore.score === 2 ? 'bg-warning-500' : 'bg-success-500'
                            : 'bg-ink-200',
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-ink-500">{pwScore.label}</p>
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <Select id="branch" label="Branch" value={form.branch} onChange={(e) => update('branch', e.target.value)}>
                  {branches.map((b) => <option key={b} value={b}>{b}</option>)}
                </Select>
                <Select id="year" label="Year" value={form.year} onChange={(e) => update('year', e.target.value)}>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </Select>
              </div>

              <Button type="submit" size="lg" fullWidth loading={loading} rightIcon={!loading ? <ArrowRight className="h-4 w-4" /> : undefined}>
                Create account
              </Button>
            </form>

            <ul className="mt-6 space-y-2 text-xs text-ink-500">
              <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-accent-500" /> Free forever — no credit card required</li>
              <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-accent-500" /> Career assessment included on day one</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function passwordStrength(pw: string): { score: number; label: string } {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  return { score, label: labels[score] };
}
