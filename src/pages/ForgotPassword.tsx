import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { AuthAside } from '@/components/auth/AuthAside';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });
    setLoading(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setSent(true);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside
        title="Reset your password"
        subtitle="Enter your email and we'll send you a secure link to get back into your account."
      />
      <div className="flex items-center justify-center bg-mesh px-4 py-12 sm:px-6">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 text-center lg:hidden">
            <Link to="/" className="font-display text-2xl font-extrabold text-ink-900">
              CareerPilot <span className="text-gradient">AI</span>
            </Link>
          </div>

          <div className="glass-card rounded-2xl p-8">
            {sent ? (
              <div className="flex flex-col items-center py-6 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-success-100 text-success-600">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h1 className="mt-5 font-display text-2xl font-bold text-ink-900">Check your inbox</h1>
                <p className="mt-2 max-w-xs text-sm text-ink-600">
                  We've sent a password reset link to <span className="font-semibold text-ink-900">{email}</span>.
                  The link expires in 60 minutes.
                </p>
                <Link to="/login" className="mt-6 inline-block">
                  <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back to login</Button>
                </Link>
              </div>
            ) : (
              <>
                <h1 className="font-display text-2xl font-bold text-ink-900">Forgot password?</h1>
                <p className="mt-2 text-sm text-ink-500">
                  No worries — enter your email and we'll send a reset link.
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
                  <Button type="submit" size="lg" fullWidth loading={loading} rightIcon={!loading ? <ArrowRight className="h-4 w-4" /> : undefined}>
                    Send reset link
                  </Button>
                </form>

                <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
                  <ArrowLeft className="h-4 w-4" /> Back to login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
