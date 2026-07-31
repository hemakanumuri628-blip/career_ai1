import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, LayoutDashboard } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { clsx } from '@/lib/utils';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 max-w-7xl px-4 sm:px-6">
        <nav className="glass flex h-16 items-center justify-between rounded-2xl px-4 sm:px-5">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive: active }) =>
                  clsx(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    active || isActive(link.to)
                      ? 'text-brand-700 bg-brand-50'
                      : 'text-ink-600 hover:text-ink-900 hover:bg-ink-100/70',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {user ? (
              <Button size="sm" leftIcon={<LayoutDashboard className="h-4 w-4" />} onClick={() => navigate('/dashboard')}>
                Dashboard
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Log in
                </Button>
                <Button size="sm" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={() => navigate('/register')}>
                  Get started
                </Button>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="grid h-10 w-10 place-items-center rounded-lg text-ink-700 hover:bg-ink-100 lg:hidden focus-ring"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:hidden">
          <div className="glass animate-fade-in-down rounded-2xl p-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    'rounded-lg px-4 py-2.5 text-sm font-medium',
                    isActive(link.to) ? 'bg-brand-50 text-brand-700' : 'text-ink-700 hover:bg-ink-100',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-ink-200/60 pt-3">
              {user ? (
                <Button fullWidth leftIcon={<LayoutDashboard className="h-4 w-4" />} onClick={() => { setOpen(false); navigate('/dashboard'); }}>
                  Go to Dashboard
                </Button>
              ) : (
                <>
                  <Button variant="outline" fullWidth onClick={() => { setOpen(false); navigate('/login'); }}>
                    Log in
                  </Button>
                  <Button fullWidth rightIcon={<ArrowRight className="h-4 w-4" />} onClick={() => { setOpen(false); navigate('/register'); }}>
                    Get started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
