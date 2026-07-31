import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, GraduationCap, Target, Briefcase, Edit3, Save, X,
  Github, Linkedin, Code2, Award, Sparkles, Flame, TrendingUp, Plus,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { clsx } from '@/lib/utils';

const branches = [
  'Computer Science', 'Artificial Intelligence', 'Data Science',
  'Electronics & Communication', 'Information Technology',
  'Mechanical', 'Civil', 'Electrical',
];
const years = ['1st Year', '2nd Year', '3rd Year', 'Final Year', 'Graduate'];

const scoreTiles = [
  { label: 'Skill Score', value: 78, tone: 'brand' as const },
  { label: 'Resume Score', value: 91, tone: 'accent' as const },
  { label: 'Interview', value: 74, tone: 'success' as const },
  { label: 'Coding', value: 66, tone: 'warning' as const },
];

const achievements = [
  { icon: Flame, label: '12-day streak', tone: 'warning' as const },
  { icon: TrendingUp, label: 'Top 15% coder', tone: 'brand' as const },
  { icon: Award, label: 'Resume 90+', tone: 'accent' as const },
  { icon: Sparkles, label: 'Roadmap 33% done', tone: 'success' as const },
];

export function Profile() {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    full_name: '',
    branch: '',
    year: '',
    college: '',
    career_goal: '',
    target_role: '',
    bio: '',
  });

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name ?? '',
        branch: profile.branch ?? branches[0],
        year: profile.year ?? years[0],
        college: profile.college ?? '',
        career_goal: profile.career_goal ?? '',
        target_role: profile.target_role ?? '',
        bio: profile.bio ?? '',
      });
    }
  }, [profile]);

  if (!user) {
    navigate('/login');
    return null;
  }

  const update = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    await supabase.from('profiles').upsert({
      id: user.id,
      ...form,
    });
    await refreshProfile();
    setSaving(false);
    setEditing(false);
  };

  const initials = (form.full_name || user.email || 'S').split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header card */}
      <Card glass className="overflow-hidden">
        <div className="relative h-32 bg-gradient-dark">
          <div className="absolute inset-0 bg-grid-dark opacity-40" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-accent-500/30 blur-3xl" />
        </div>
        <CardBody className="-mt-12 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <span className="grid h-24 w-24 place-items-center rounded-2xl bg-gradient-brand text-2xl font-extrabold text-white shadow-glow ring-4 ring-white">
                {initials}
              </span>
              <div className="pb-1">
                <h1 className="font-display text-2xl font-extrabold text-ink-900">
                  {form.full_name || 'Student'}
                </h1>
                <p className="text-sm text-ink-500">{user.email}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {form.branch && <Badge tone="brand">{form.branch}</Badge>}
                  {form.year && <Badge tone="accent">{form.year}</Badge>}
                  {form.target_role && <Badge tone="neutral">{form.target_role}</Badge>}
                </div>
              </div>
            </div>
            <Button
              variant={editing ? 'outline' : 'primary'}
              leftIcon={editing ? <X className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
              onClick={() => setEditing((v) => !v)}
            >
              {editing ? 'Cancel' : 'Edit profile'}
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Score tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {scoreTiles.map((s) => (
          <Card key={s.label} hover className="flex items-center gap-4 p-5">
            <ProgressRing value={s.value} size={72} strokeWidth={8} tone={s.tone} />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-ink-400">{s.label}</p>
              <p className="font-display text-xl font-bold text-ink-900">{s.value}%</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <Card className="p-6">
        <h3 className="font-display text-base font-bold text-ink-900">Achievements</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a) => (
            <div key={a.label} className="flex items-center gap-3 rounded-xl bg-ink-50 p-4">
              <span className={clsx('grid h-10 w-10 place-items-center rounded-lg',
                a.tone === 'warning' && 'bg-warning-100 text-warning-600',
                a.tone === 'brand' && 'bg-brand-100 text-brand-600',
                a.tone === 'accent' && 'bg-accent-100 text-accent-600',
                a.tone === 'success' && 'bg-success-100 text-success-600',
              )}>
                <a.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-ink-700">{a.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Editable details */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-ink-900">Profile Details</h3>
          {editing && (
            <Button size="sm" leftIcon={<Save className="h-4 w-4" />} loading={saving} onClick={handleSave}>
              Save changes
            </Button>
          )}
        </div>

        {editing ? (
          <div className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Full name" value={form.full_name} onChange={(e) => update('full_name', e.target.value)} leftIcon={<User className="h-4 w-4" />} />
              <Input label="Email (read-only)" value={user.email ?? ''} disabled leftIcon={<Mail className="h-4 w-4" />} />
              <Select label="Branch" value={form.branch} onChange={(e) => update('branch', e.target.value)}>
                {branches.map((b) => <option key={b} value={b}>{b}</option>)}
              </Select>
              <Select label="Year" value={form.year} onChange={(e) => update('year', e.target.value)}>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </Select>
              <Input label="College" placeholder="e.g. NIT Trichy" value={form.college} onChange={(e) => update('college', e.target.value)} leftIcon={<GraduationCap className="h-4 w-4" />} />
              <Input label="Target role" placeholder="e.g. AI Engineer" value={form.target_role} onChange={(e) => update('target_role', e.target.value)} leftIcon={<Briefcase className="h-4 w-4" />} />
            </div>
            <Input label="Career goal" placeholder="e.g. Become an AI Engineer at a product company" value={form.career_goal} onChange={(e) => update('career_goal', e.target.value)} leftIcon={<Target className="h-4 w-4" />} />
            <Textarea label="Bio" placeholder="Tell us about your interests and aspirations…" value={form.bio} onChange={(e) => update('bio', e.target.value)} />
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <DetailRow icon={User} label="Full name" value={form.full_name || '—'} />
            <DetailRow icon={Mail} label="Email" value={user.email ?? '—'} />
            <DetailRow icon={GraduationCap} label="Branch" value={form.branch || '—'} />
            <DetailRow icon={GraduationCap} label="Year" value={form.year || '—'} />
            <DetailRow icon={Briefcase} label="College" value={form.college || '—'} />
            <DetailRow icon={Target} label="Target role" value={form.target_role || '—'} />
            <div className="sm:col-span-2">
              <DetailRow icon={Target} label="Career goal" value={form.career_goal || '—'} />
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Bio</p>
              <p className="mt-1.5 text-sm text-ink-700">{form.bio || 'No bio added yet. Click "Edit profile" to add one.'}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Linked accounts */}
      <Card className="p-6">
        <h3 className="font-display text-base font-bold text-ink-900">Linked Accounts</h3>
        <p className="mt-1 text-sm text-ink-500">Connect platforms for skill gap analysis and coding tracking.</p>
        <div className="mt-5 space-y-3">
          <LinkedRow icon={Github} label="GitHub" status="Connected · 42 repos" connected />
          <LinkedRow icon={Linkedin} label="LinkedIn" status="Connected" connected />
          <LinkedRow icon={Code2} label="LeetCode" status="Not connected" />
          <LinkedRow icon={Code2} label="HackerRank" status="Not connected" />
        </div>
      </Card>

      {/* Skills */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-ink-900">Skills</h3>
          <Button size="sm" variant="ghost" leftIcon={<Plus className="h-4 w-4" />}>Add skill</Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(profile?.skills?.length ? profile.skills : ['Python', 'SQL', 'Pandas', 'Git', 'JavaScript']).map((s: string) => (
            <Badge key={s} tone="brand" className="px-3 py-1.5">{s}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{label}</p>
      <div className="mt-1.5 flex items-center gap-2 text-sm text-ink-700">
        <Icon className="h-4 w-4 text-ink-400" /> {value}
      </div>
    </div>
  );
}

function LinkedRow({ icon: Icon, label, status, connected }: { icon: typeof Github; label: string; status: string; connected?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-ink-100 p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink-50 text-ink-700">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-bold text-ink-900">{label}</p>
          <p className="text-xs text-ink-400">{status}</p>
        </div>
      </div>
      <Button size="sm" variant={connected ? 'outline' : 'primary'}>
        {connected ? 'Manage' : 'Connect'}
      </Button>
    </div>
  );
}
