import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Target, FileText, Mic, Code2, Flame, ArrowRight, Sparkles,
  CheckCircle2, Clock, BookOpen, Trophy, Zap,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Reveal } from '@/components/ui/Reveal';
import { useAuth } from '@/context/AuthContext';
import { clsx } from '@/lib/utils';

type StatCard = {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down' | 'flat';
  tone: 'brand' | 'accent' | 'success' | 'warning';
};

const stats: StatCard[] = [
  { icon: Target, label: 'Skill Score', value: '78', delta: '+6 this week', trend: 'up', tone: 'brand' },
  { icon: FileText, label: 'Resume Score', value: '91', delta: '+12 this week', trend: 'up', tone: 'accent' },
  { icon: Mic, label: 'Interview Readiness', value: '74', delta: '+8 this week', trend: 'up', tone: 'success' },
  { icon: Code2, label: 'Coding Activity', value: '66', delta: '+3 this week', trend: 'up', tone: 'warning' },
];

const weeklyActivity = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 82 },
  { day: 'Wed', value: 48 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 72 },
  { day: 'Sat', value: 55 },
  { day: 'Sun', value: 88 },
];

const skillRadar = [
  { label: 'Python', value: 88 },
  { label: 'DSA', value: 72 },
  { label: 'ML', value: 64 },
  { label: 'System Design', value: 45 },
  { label: 'SQL', value: 80 },
  { label: 'Communication', value: 70 },
];

const roadmap = [
  { month: 'Month 1', topic: 'Python Foundations', status: 'done' },
  { month: 'Month 2', topic: 'Machine Learning', status: 'done' },
  { month: 'Month 3', topic: 'Deep Learning', status: 'active' },
  { month: 'Month 4', topic: 'NLP', status: 'upcoming' },
  { month: 'Month 5', topic: 'Projects', status: 'upcoming' },
  { month: 'Month 6', topic: 'Interview Prep', status: 'upcoming' },
];

const recentActivity = [
  { icon: CheckCircle2, text: 'Completed "Python Loops & Functions" lesson', time: '2h ago', tone: 'success' },
  { icon: Zap, text: 'AI mentor suggested learning PyTorch next', time: '5h ago', tone: 'brand' },
  { icon: Flame, text: 'Hit a 12-day coding streak on LeetCode', time: '1d ago', tone: 'warning' },
  { icon: FileText, text: 'Resume score improved from 79 to 91', time: '2d ago', tone: 'accent' },
  { icon: Mic, text: 'Completed mock interview — confidence 74%', time: '3d ago', tone: 'success' },
] as const;

export function Dashboard() {
  const { profile, user } = useAuth();
  const [greeting, setGreeting] = useState('Welcome back');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const firstName = (profile?.full_name || user?.email?.split('@')[0] || 'Student').split(' ')[0];
  const placementReadiness = Math.round((78 + 91 + 74 + 66) / 4);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Greeting */}
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-ink-900 sm:text-3xl">
              {greeting}, {firstName}
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              You're <span className="font-bold text-brand-700">{placementReadiness}%</span> placement ready. Keep the momentum going.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge tone="success" dot>On track for AI Engineer</Badge>
            <Link to="/profile">
              <Button size="sm" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>View profile</Button>
            </Link>
          </div>
        </div>
      </Reveal>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 60}>
            <Card hover className="p-5">
              <div className="flex items-center justify-between">
                <span className={clsx('grid h-11 w-11 place-items-center rounded-xl text-white',
                  s.tone === 'brand' && 'bg-gradient-to-br from-brand-500 to-brand-700',
                  s.tone === 'accent' && 'bg-gradient-to-br from-accent-500 to-accent-700',
                  s.tone === 'success' && 'bg-gradient-to-br from-success-500 to-success-700',
                  s.tone === 'warning' && 'bg-gradient-to-br from-warning-400 to-warning-600',
                )}>
                  <s.icon className="h-5 w-5" />
                </span>
                <span className={clsx('flex items-center gap-1 text-xs font-bold', s.trend === 'up' ? 'text-success-600' : 'text-ink-400')}>
                  <TrendingUp className="h-3.5 w-3.5" /> {s.delta}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-ink-400">{s.label}</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-ink-900">{s.value}<span className="text-lg text-ink-300">%</span></p>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Placement readiness ring */}
        <Reveal className="lg:col-span-1">
          <Card className="flex h-full flex-col items-center p-6">
            <div className="flex w-full items-center justify-between">
              <h3 className="font-display text-base font-bold text-ink-900">Placement Readiness</h3>
              <Badge tone="brand">Live</Badge>
            </div>
            <ProgressRing value={placementReadiness} size={160} strokeWidth={14} sublabel="overall" className="mt-6" />
            <p className="mt-5 text-center text-sm text-ink-500">
              You're <span className="font-bold text-brand-700">8%</span> away from your target. Complete 2 more milestones this week.
            </p>
            <div className="mt-5 grid w-full grid-cols-2 gap-3">
              <div className="rounded-xl bg-ink-50 p-3 text-center">
                <p className="text-xs text-ink-400">Goal</p>
                <p className="text-sm font-bold text-ink-900">AI Engineer</p>
              </div>
              <div className="rounded-xl bg-ink-50 p-3 text-center">
                <p className="text-xs text-ink-400">ETA</p>
                <p className="text-sm font-bold text-ink-900">~3 months</p>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Weekly activity chart */}
        <Reveal delay={80} className="lg:col-span-2">
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-ink-900">Weekly Activity</h3>
                <p className="text-xs text-ink-400">Your learning and practice hours this week</p>
              </div>
              <Badge tone="accent"><TrendingUp className="h-3 w-3" /> +18% vs last week</Badge>
            </div>
            <div className="mt-8 flex h-48 items-end justify-between gap-3">
              {weeklyActivity.map((d, i) => (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full items-end justify-center" style={{ height: '160px' }}>
                    <div
                      className="w-full max-w-[2.5rem] rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-700 hover:from-brand-700 hover:to-brand-500"
                      style={{ height: `${d.value}%`, animationDelay: `${i * 80}ms` }}
                      title={`${d.value}%`}
                    />
                  </div>
                  <span className="text-xs font-medium text-ink-500">{d.day}</span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      {/* Skill radar + Roadmap */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Skill breakdown */}
        <Reveal>
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-ink-900">Skill Breakdown</h3>
              <Link to="/profile" className="text-xs font-semibold text-brand-700 hover:underline">Details</Link>
            </div>
            <div className="mt-6 space-y-4">
              {skillRadar.map((s, i) => (
                <div key={s.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink-700">{s.label}</span>
                    <span className="font-bold text-ink-900">{s.value}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
                    <div
                      className="h-full rounded-full bg-gradient-brand transition-all duration-700"
                      style={{ width: `${s.value}%`, transitionDelay: `${i * 80}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Roadmap */}
        <Reveal delay={80}>
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-ink-900">Your Roadmap</h3>
                <p className="text-xs text-ink-400">Goal: Become an AI Engineer</p>
              </div>
              <Badge tone="brand">2 / 6 done</Badge>
            </div>
            <div className="mt-6 space-y-1">
              {roadmap.map((r, i) => (
                <div key={r.month} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className={clsx(
                      'grid h-9 w-9 place-items-center rounded-full text-xs font-bold ring-4 ring-white',
                      r.status === 'done' && 'bg-success-500 text-white',
                      r.status === 'active' && 'bg-gradient-brand text-white shadow-glow',
                      r.status === 'upcoming' && 'bg-ink-100 text-ink-400',
                    )}>
                      {r.status === 'done' ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                    </span>
                    {i < roadmap.length - 1 && (
                      <span className={clsx('my-1 w-0.5 flex-1', r.status === 'done' ? 'bg-success-300' : 'bg-ink-100')} style={{ minHeight: '20px' }} />
                    )}
                  </div>
                  <div className="pb-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{r.month}</p>
                    <p className={clsx('text-sm font-bold', r.status === 'upcoming' ? 'text-ink-500' : 'text-ink-900')}>{r.topic}</p>
                    {r.status === 'active' && <Badge tone="brand" className="mt-1.5">In progress</Badge>}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      {/* Recent activity + AI suggestion */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-ink-900">Recent Activity</h3>
              <Link to="/profile" className="text-xs font-semibold text-brand-700 hover:underline">View all</Link>
            </div>
            <ul className="mt-5 space-y-1">
              {recentActivity.map((a, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-ink-50">
                  <span className={clsx('grid h-9 w-9 shrink-0 place-items-center rounded-lg',
                    a.tone === 'success' && 'bg-success-100 text-success-600',
                    a.tone === 'brand' && 'bg-brand-100 text-brand-600',
                    a.tone === 'warning' && 'bg-warning-100 text-warning-600',
                    a.tone === 'accent' && 'bg-accent-100 text-accent-600',
                  )}>
                    <a.icon className="h-4 w-4" />
                  </span>
                  <p className="flex-1 text-sm text-ink-700">{a.text}</p>
                  <span className="text-xs text-ink-400">{a.time}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        {/* AI mentor suggestion */}
        <Reveal delay={80}>
          <Card className="flex h-full flex-col overflow-hidden">
            <div className="relative overflow-hidden bg-gradient-dark p-6 text-white">
              <div className="absolute inset-0 bg-grid-dark opacity-40" />
              <div className="relative flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15">
                  <Sparkles className="h-5 w-5 text-accent-300" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold">AI Mentor</p>
                  <p className="text-xs text-ink-400">Daily suggestion</p>
                </div>
              </div>
              <p className="relative mt-4 text-sm leading-relaxed text-ink-200">
                You're strong in Python and SQL but System Design is lagging. I recommend
                spending 45 mins/day on scalability fundamentals this week.
              </p>
            </div>
            <CardBody className="flex flex-1 flex-col">
              <div className="flex items-center gap-2 text-sm text-ink-600">
                <Clock className="h-4 w-4 text-ink-400" /> Suggested today
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm text-ink-600">
                <BookOpen className="h-4 w-4 text-ink-400" /> System Design Fundamentals
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm text-ink-600">
                <Trophy className="h-4 w-4 text-ink-400" /> +15 skill score potential
              </div>
              <Button className="mt-auto" fullWidth rightIcon={<ArrowRight className="h-4 w-4" />}>
                Ask AI Mentor
              </Button>
            </CardBody>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
