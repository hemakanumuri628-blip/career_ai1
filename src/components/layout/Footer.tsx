import { Link } from 'react-router-dom';
import { Radar, Mail, Github, Linkedin, Twitter, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

const footerLinks = {
  Product: [
    { label: 'Features', to: '/features' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'About', to: '/about' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Careers', to: '/about' },
    { label: 'Blog', to: '/about' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/contact' },
    { label: 'Terms of Service', to: '/contact' },
    { label: 'Cookie Policy', to: '/contact' },
    { label: 'GDPR', to: '/contact' },
  ],
};

const socials = [
  { Icon: Github, href: 'https://github.com', label: 'GitHub' },
  { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-950 text-ink-300">
      <div className="absolute inset-0 bg-mesh-dark opacity-60" />
      <div className="absolute inset-0 bg-grid-dark opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
              The AI Career Operating System for engineering students. Discover your strengths,
              bridge skill gaps, and confidently transition from education to meaningful employment.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a href="mailto:hello@careerpilot.ai" className="flex items-center gap-2.5 text-ink-400 hover:text-accent-300 transition-colors">
                <Mail className="h-4 w-4" /> hello@careerpilot.ai
              </a>
              <p className="flex items-center gap-2.5 text-ink-400">
                <Phone className="h-4 w-4" /> +91 80 4567 8900
              </p>
              <p className="flex items-center gap-2.5 text-ink-400">
                <MapPin className="h-4 w-4" /> Bengaluru, India
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-ink-400 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:text-accent-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">{heading}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-ink-400 transition-colors hover:text-accent-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} CareerPilot AI. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-ink-500">
            <Radar className="h-3.5 w-3.5 text-accent-400" />
            Navigate Your Future with AI
          </p>
        </div>
      </div>
    </footer>
  );
}
