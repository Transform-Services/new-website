import { useEffect, useState } from 'react';
import { Link } from './Link';
import { NAV, TAGLINE, EMAIL, COPYRIGHT } from './site-data';
import { ChevronDown, Mail } from 'lucide-react';

type NavItem = (typeof NAV)[number];

function isActive(path: string, item: NavItem): boolean {
  if (item.href === path) return true;
  return item.children?.some((c) => c.href === path) ?? false;
}

function DesktopMenu({ path }: { path: string }) {
  return (
    <nav className="hidden md:flex items-center gap-1">
      {NAV.map((item) => (
        <div key={item.label} className="relative group">
          <Link
            href={item.href}
            className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              isActive(path, item)
                ? 'text-white bg-teal-700'
                : 'text-slate-700 hover:text-teal-700 hover:bg-teal-50'
            }`}
          >
            {item.label}
            {item.children && <ChevronDown className="h-4 w-4 opacity-60" />}
          </Link>
          {item.children && (
            <div className="absolute left-0 top-full pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
              <div className="min-w-56 bg-white rounded-lg shadow-lg ring-1 ring-slate-200 py-2">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={`block px-4 py-2 text-sm transition-colors ${
                      path === child.href
                        ? 'text-teal-700 bg-teal-50 font-medium'
                        : 'text-slate-700 hover:bg-teal-50 hover:text-teal-700'
                    }`}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
      <a
        href="/news"
        className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
      >
        News
      </a>
    </nav>
  );
}

function MobileMenu({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:text-teal-700 rounded-md border border-slate-200"
      >
        Menu
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg ring-1 ring-slate-200 py-2 z-50">
          {NAV.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                className={`block px-4 py-2 text-sm font-medium ${
                  isActive(path, item) ? 'text-teal-700 bg-teal-50' : 'text-slate-800'
                }`}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={`block pl-8 pr-4 py-2 text-sm ${
                    path === child.href ? 'text-teal-700 font-medium' : 'text-slate-600'
                  }`}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <a
            href="/news"
            className="block px-4 py-2 text-sm font-medium text-slate-800 border-t border-slate-100 mt-2 pt-3"
          >
            News
          </a>
        </div>
      )}
    </div>
  );
}

function TslLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-md bg-teal-800 text-white font-bold tracking-wide ${className}`}
    >
      <span className="text-lg">TSL</span>
      <span className="ml-2 hidden sm:inline text-xs font-medium tracking-widest uppercase opacity-80">
        Transform Services
      </span>
    </div>
  );
}

export function SiteShell({ path, children }: { path: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <Link href="/" className="shrink-0">
              <TslLogo className="h-14 w-56" />
            </Link>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 pb-1">
              <p className="text-sm text-slate-500 max-w-md leading-relaxed">{TAGLINE}</p>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 whitespace-nowrap"
              >
                <Mail className="h-4 w-4" />
                {EMAIL}
              </a>
            </div>
          </div>
          <div className="mt-4 h-1 w-full bg-gradient-to-r from-teal-600 via-teal-400 to-slate-200 rounded-full" />
          <div className="flex items-center justify-between py-2">
            <DesktopMenu path={path} />
            <MobileMenu path={path} />
          </div>
        </div>
      </header>
      <main className="flex-1 w-full">{children}</main>
      <footer className="bg-slate-800 text-slate-300 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-sm flex flex-col sm:flex-row items-center justify-between gap-2">
          <TslLogo className="h-9 w-36 bg-teal-700" />
          <p className="text-xs sm:text-sm text-slate-400">{COPYRIGHT}</p>
        </div>
      </footer>
    </div>
  );
}

export function PageHeading({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="mb-10">
      {kicker && (
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-2">{kicker}</p>
      )}
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">{title}</h1>
      <div className="mt-4 h-1 w-16 bg-teal-600 rounded-full" />
    </div>
  );
}
