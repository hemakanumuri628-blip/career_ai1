import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, Settings, Bell, Search, LogOut, Menu, X,
  Radar, Sparkles, ChevronDown, Flame, TrendingUp,
} from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';
import { clsx } from '@/lib/utils';
import { useNotifications } from '@/hooks/useNotifications';

const navItems = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export function DashboardLayout() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { notifications, unread, markAllRead } = useNotifications();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Student';
  const initials = displayName.split(' ').map((s: string) => s[0]).slice(0, 2).join('').toUpperCase();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-mesh">
      {/* Sidebar — desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-ink-100 bg-white/80 backdrop-blur-xl lg:flex">
        <SidebarContent />
      </aside>

      {/* Sidebar — mobile drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-white shadow-soft-lg animate-slide-in-right">
            <div className="flex items-center justify-between border-b border-ink-100 p-4">
              <Logo />
              <button onClick={() => setSidebarOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg text-ink-500 hover:bg-ink-100" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-lg text-ink-600 hover:bg-ink-100 lg:hidden focus-ring"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Search */}
            <div className="relative hidden flex-1 max-w-md sm:block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                placeholder="Search courses, skills, resources…"
                className="h-10 w-full rounded-xl border border-ink-200 bg-ink-50/60 pl-10 pr-4 text-sm text-ink-800 placeholder:text-ink-400 transition-all focus-ring focus:border-brand-400 focus:bg-white"
              />
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              {/* Streak chip */}
              <div className="hidden items-center gap-1.5 rounded-full bg-warning-50 px-3 py-1.5 text-xs font-bold text-warning-700 ring-1 ring-inset ring-warning-200 sm:flex">
                <Flame className="h-3.5 w-3.5" /> 12 day streak
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => { setNotifOpen((v) => !v); if (!notifOpen) markAllRead(); }}
                  className="relative grid h-10 w-10 place-items-center rounded-xl text-ink-600 hover:bg-ink-100 focus-ring"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  {unread > 0 && (
                    <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-error-500 px-1 text-[0.6rem] font-bold text-white">
                      {unread}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft-lg animate-fade-in-down">
                    <div className="border-b border-ink-100 p-4">
                      <p className="font-display text-sm font-bold text-ink-900">Notifications</p>
                    </div>
                    <div className="max-h-80 overflow-y-auto scrollbar-none">
                      {notifications.length === 0 ? (
                        <p className="p-6 text-center text-sm text-ink-400">You're all caught up.</p>
                      ) : (
                        notifications.slice(0, 6).map((n) => (
                          <div key={n.id} className="flex gap-3 border-b border-ink-50 p-4 last:border-0">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                              <Sparkles className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-ink-900">{n.title}</p>
                              <p className="text-xs text-ink-500">{n.message}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-ink-100 focus-ring"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand text-sm font-bold text-white">
                    {initials}
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block text-sm font-bold leading-tight text-ink-900">{displayName}</span>
                    <span className="block text-xs text-ink-400">{profile?.branch ?? 'Student'}</span>
                  </span>
                  <ChevronDown className="hidden h-4 w-4 text-ink-400 sm:block" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft-lg animate-fade-in-down">
                    <div className="border-b border-ink-100 p-4">
                      <p className="text-sm font-bold text-ink-900">{displayName}</p>
                      <p className="truncate text-xs text-ink-400">{user?.email}</p>
                    </div>
                    <div className="p-2">
                      <Link to="/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-ink-700 hover:bg-ink-100">
                        <User className="h-4 w-4" /> My profile
                      </Link>
                      <Link to="/settings" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-ink-700 hover:bg-ink-100">
                        <Settings className="h-4 w-4" /> Settings
                      </Link>
                      <button onClick={handleSignOut} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-error-600 hover:bg-error-50">
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="hidden border-b border-ink-100 p-5 lg:block">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 p-4">
        <p className="px-3 pb-2 pt-2 text-xs font-bold uppercase tracking-wider text-ink-400">Menu</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all',
                isActive
                  ? 'bg-gradient-brand text-white shadow-glow'
                  : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
              )
            }
          >
            <item.icon className="h-5 w-5" /> {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Upsell card */}
      <div className="p-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-dark p-5 text-white">
          <div className="absolute inset-0 bg-grid-dark opacity-40" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <Radar className="h-5 w-5 text-accent-400" />
              <span className="font-display text-sm font-bold">Upgrade to Pro</span>
            </div>
            <p className="mt-2 text-xs text-ink-300">Unlock mock interviews, resume builder & unlimited AI mentor.</p>
            <Link to="/pricing" onClick={onNavigate} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent-300 hover:text-accent-200">
              View plans <TrendingUp className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
