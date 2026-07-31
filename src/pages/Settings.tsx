import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Bell, Palette, Shield, LogOut, Mail, Lock, Eye, EyeOff,
  Check, AlertCircle, Monitor, Moon, Sun, Trash2, Key, Smartphone,
} from 'lucide-react';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { clsx } from '@/lib/utils';

type Tab = 'account' | 'notifications' | 'appearance' | 'security';

const tabs: { id: Tab; label: string; icon: typeof User }[] = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security', icon: Shield },
];

export function Settings() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState<Tab>('account');
  const [saved, setSaved] = useState(false);

  const flashSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-ink-900 sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-ink-500">Manage your account, preferences and security.</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2.5 rounded-xl bg-success-50 p-3.5 text-sm font-medium text-success-700 ring-1 ring-inset ring-success-200 animate-fade-in-down">
          <Check className="h-4 w-4" /> Your changes have been saved.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Tab nav */}
        <Card className="h-max p-3">
          <nav className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={clsx(
                  'flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all',
                  active === t.id ? 'bg-gradient-brand text-white shadow-soft' : 'text-ink-600 hover:bg-ink-100',
                )}
              >
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </nav>
        </Card>

        {/* Tab content */}
        <div className="space-y-6">
          {active === 'account' && <AccountTab email={user?.email ?? ''} onSave={flashSaved} />}
          {active === 'notifications' && <NotificationsTab onSave={flashSaved} />}
          {active === 'appearance' && <AppearanceTab onSave={flashSaved} />}
          {active === 'security' && (
            <SecurityTab onSignOut={handleSignOut} onSave={flashSaved} />
          )}
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <Card className="p-6">
      <h3 className="font-display text-base font-bold text-ink-900">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      <div className="mt-5">{children}</div>
    </Card>
  );
}

function AccountTab({ email, onSave }: { email: string; onSave: () => void }) {
  const [name, setName] = useState('');
  return (
    <>
      <SectionCard title="Personal information" subtitle="Update your display name and email.">
        <div className="space-y-5">
          <Input label="Display name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" leftIcon={<User className="h-4 w-4" />} />
          <Input label="Email address" value={email} disabled leftIcon={<Mail className="h-4 w-4" />} hint="Email cannot be changed from this screen." />
          <div className="flex justify-end">
            <Button onClick={onSave} leftIcon={<Check className="h-4 w-4" />}>Save changes</Button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Plan & billing" subtitle="Your current subscription.">
        <div className="flex items-center justify-between rounded-xl bg-gradient-brand-soft p-5 ring-1 ring-inset ring-brand-200">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-display text-lg font-bold text-ink-900">Free Plan</p>
              <Badge tone="brand">Active</Badge>
            </div>
            <p className="mt-1 text-sm text-ink-500">Upgrade to unlock mock interviews and the resume builder.</p>
          </div>
          <Button variant="outline" size="sm">Upgrade</Button>
        </div>
      </SectionCard>
    </>
  );
}

function NotificationsTab({ onSave }: { onSave: () => void }) {
  const [prefs, setPrefs] = useState({
    roadmap: true,
    weekly: true,
    streaks: true,
    courses: true,
    internships: false,
    product: false,
  });
  const rows: { key: keyof typeof prefs; label: string; desc: string }[] = [
    { key: 'roadmap', label: 'Roadmap reminders', desc: 'Get nudged when a milestone is due.' },
    { key: 'weekly', label: 'Weekly progress report', desc: 'A summary of your activity every Monday.' },
    { key: 'streaks', label: 'Streak alerts', desc: 'Don’t lose your coding streak — we’ll remind you.' },
    { key: 'courses', label: 'New course recommendations', desc: 'When AI finds a course matching your goal.' },
    { key: 'internships', label: 'Internship matches', desc: 'Alerts when a matching internship appears.' },
    { key: 'product', label: 'Product updates', desc: 'Occasional news about new features.' },
  ];
  return (
    <SectionCard title="Notification preferences" subtitle="Choose what we ping you about.">
      <div className="divide-y divide-ink-100">
        {rows.map((r) => (
          <div key={r.key} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
            <div>
              <p className="text-sm font-semibold text-ink-900">{r.label}</p>
              <p className="text-xs text-ink-500">{r.desc}</p>
            </div>
            <Toggle on={prefs[r.key]} onToggle={() => setPrefs((p) => ({ ...p, [r.key]: !p[r.key] }))} />
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-end">
        <Button onClick={onSave} leftIcon={<Check className="h-4 w-4" />}>Save preferences</Button>
      </div>
    </SectionCard>
  );
}

function AppearanceTab({ onSave }: { onSave: () => void }) {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const themes: { id: typeof theme; label: string; icon: typeof Sun }[] = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ];
  return (
    <SectionCard title="Appearance" subtitle="Customize how CareerPilot looks for you.">
      <p className="text-sm font-medium text-ink-700">Theme</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={clsx(
              'flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all',
              theme === t.id ? 'border-brand-400 bg-brand-50' : 'border-ink-200 hover:border-ink-300',
            )}
          >
            <t.icon className={clsx('h-5 w-5', theme === t.id ? 'text-brand-600' : 'text-ink-400')} />
            <span className={clsx('text-sm font-semibold', theme === t.id ? 'text-brand-700' : 'text-ink-700')}>{t.label}</span>
            {theme === t.id && <Check className="ml-auto h-4 w-4 text-brand-600" />}
          </button>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-2 text-xs text-ink-400">
        <AlertCircle className="h-3.5 w-3.5" /> Dark mode is coming soon. Your preference has been saved.
      </p>
      <div className="mt-5 flex justify-end">
        <Button onClick={onSave} leftIcon={<Check className="h-4 w-4" />}>Save appearance</Button>
      </div>
    </SectionCard>
  );
}

function SecurityTab({ onSignOut, onSave }: { onSignOut: () => void; onSave: () => void }) {
  const [showPw, setShowPw] = useState(false);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChangePw = async () => {
    setError(null);
    if (pw.length < 6) return setError('Password must be at least 6 characters.');
    if (pw !== pw2) return setError('Passwords do not match.');
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password: pw });
    setLoading(false);
    if (updateError) return setError(updateError.message);
    setPw(''); setPw2('');
    onSave();
  };

  return (
    <>
      <SectionCard title="Password" subtitle="Update your password regularly to stay secure.">
        {error && (
          <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-error-50 p-3.5 text-sm text-error-700 ring-1 ring-inset ring-error-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </div>
        )}
        <div className="space-y-5">
          <Input
            label="New password"
            type={showPw ? 'text' : 'password'}
            placeholder="At least 6 characters"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            leftIcon={<Lock className="h-4 w-4" />}
            rightSlot={
              <button type="button" onClick={() => setShowPw((v) => !v)} className="grid h-8 w-8 place-items-center rounded-lg text-ink-400 hover:text-ink-700" aria-label="Toggle password visibility">
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          <Input
            label="Confirm new password"
            type={showPw ? 'text' : 'password'}
            placeholder="Re-enter password"
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            leftIcon={<Lock className="h-4 w-4" />}
          />
          <div className="flex justify-end">
            <Button onClick={handleChangePw} loading={loading} leftIcon={<Key className="h-4 w-4" />}>Update password</Button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Sessions" subtitle="Devices currently signed in to your account.">
        <div className="space-y-3">
          <SessionRow icon={Monitor} label="This browser" detail="Bengaluru, India · Active now" active />
          <SessionRow icon={Smartphone} label="Chrome · Android" detail="Mumbai, India · 2 days ago" />
        </div>
      </SectionCard>

      <Card className="border-error-200 p-6">
        <h3 className="font-display text-base font-bold text-error-700">Danger zone</h3>
        <p className="mt-1 text-sm text-ink-500">Sign out of your account on this device.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="danger" leftIcon={<LogOut className="h-4 w-4" />} onClick={onSignOut}>Sign out</Button>
          <Button variant="outline" leftIcon={<Trash2 className="h-4 w-4" />} className="border-error-200 text-error-600 hover:bg-error-50">Delete account</Button>
        </div>
      </Card>
    </>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      className={clsx(
        'relative h-6 w-11 shrink-0 rounded-full transition-colors focus-ring',
        on ? 'bg-brand-600' : 'bg-ink-200',
      )}
    >
      <span className={clsx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-soft transition-transform', on ? 'translate-x-[1.375rem]' : 'translate-x-0.5')} />
    </button>
  );
}

function SessionRow({ icon: Icon, label, detail, active }: { icon: typeof Monitor; label: string; detail: string; active?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-ink-100 p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink-50 text-ink-700">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-bold text-ink-900">{label}</p>
          <p className="text-xs text-ink-400">{detail}</p>
        </div>
      </div>
      {active ? <Badge tone="success" dot>Active</Badge> : <Button size="sm" variant="ghost">Revoke</Button>}
    </div>
  );
}
