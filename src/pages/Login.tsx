import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { AuthAside } from '@/components/auth/AuthAside';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (signInError) {
      setError(signInError.message === 'Invalid login credentials'
        ? 'Incorrect email or password. Please try again.'
        : signInError.message);
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside
        title="Welcome back to your career cockpit"
        subtitle="Pick up where you left off — your roadmap, scores and progress are waiting."
      />
      <div className="flex items-center justify-center bg-mesh px-4 py-12 sm:px-6">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 text-center lg:hidden">
            <Link to="/" className="font-display text-2xl font-extrabold text-ink-900">
              CareerPilot <span className="text-gradient">AI</span>
            </Link>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h1 className="font-display text-2xl font-bold text-ink-900">Log in</h1>
            <p className="mt-2 text-sm text-ink-500">
              New here?{' '}
              <Link to="/register" className="font-semibold text-brand-700 hover:underline">Create an account</Link>
            </p>

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-error-50 p-3.5 text-sm text-error-700 ring-1 ring-inset ring-error-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <Input
                id="email"
                type="email"
                label="Email address"
                placeholder="you@example.com"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                id="password"
                type={showPw ? 'text' : 'password'}
                label="Password"
                placeholder="••••••••"
                autoComplete="current-password"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-ink-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500" />
                  Remember me
                </label>
                <Link to="/forgot-password" className="font-semibold text-brand-700 hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" size="lg" fullWidth loading={loading} rightIcon={!loading ? <ArrowRight className="h-4 w-4" /> : undefined}>
                Log in
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-ink-400">
            By logging in you agree to our{' '}
            <Link to="/contact" className="hover:underline">Terms</Link> and{' '}
            <Link to="/contact" className="hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
