import { useEffect, useState } from 'react';

// Client-side routing that maps old Muse .html URLs to the new pages.
// "about.html" and "/about" both resolve to the same page, so inbound
// links and bookmarks to the original site keep working.
const EXT = /\.html?$/i;

export function normalizePath(urlPath: string): string {
  let p = urlPath.split('?')[0].split('#')[0];
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  p = p.replace(EXT, '');
  if (p === '/index') p = '/';
  if (p === '') p = '/';
  return p;
}

function currentPath(): string {
  return normalizePath(window.location.pathname);
}

export function navigate(to: string) {
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

export function useLocation(): string {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return path;
}

export function Link({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const external = /^https?:|^mailto:/.test(href);
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  const to = href.startsWith('/') ? href : `/${href}`;
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        navigate(normalizePath(to));
      }}
    >
      {children}
    </a>
  );
}
