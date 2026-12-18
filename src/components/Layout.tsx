import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X, Instagram } from 'lucide-react';
import { useSettings } from '@/lib/useSettings';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/cars', label: 'Cars in Stock' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const settings = useSettings();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-ink-100">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/everest_auto_empire_14050923_191158865.jpg" alt="Everest Auto Empire" className="h-11 w-11 rounded-full object-cover" />
            <span className="font-display font-bold text-lg leading-tight">
              Everest <span className="text-brand-600">Auto Empire</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-600 bg-brand-50'
                      : 'text-ink-700 hover:text-ink-900 hover:bg-ink-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white hover:bg-ink-800 transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-ink-700 hover:bg-ink-50"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden border-t border-ink-100 bg-white px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'text-brand-600 bg-brand-50' : 'text-ink-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center justify-center gap-2 rounded-lg bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> {settings.phone}
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-ink-950 text-ink-300 mt-16">
        <div className="container-x py-12 grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/everest_auto_empire_14050923_191158865.jpg" alt="Everest Auto Empire" className="h-11 w-11 rounded-full object-cover" />
              <span className="font-display font-bold text-lg text-white">
                Everest <span className="text-brand-400">Auto Empire</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Rajkot's trusted destination for genuine second hand cars. Quality checked,
              fairly priced, fully documented.
            </p>
            <a
              href={settings.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-ink-200 hover:text-white transition-colors"
            >
              <Instagram className="h-4 w-4" /> everest_auto_empire
            </a>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Visit Us
            </h3>
            <ul className="space-y-2 text-sm">
              <li>{settings.address}</li>
              <li>
                <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li>{settings.timings}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ink-800 py-4">
          <p className="container-x text-center text-xs text-ink-400">
            © {new Date().getFullYear()} Everest Auto Empire, Rajkot. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
