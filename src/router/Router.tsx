import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { APP_MOUNT_BASE } from '../utils/assetUrl';

const KNOWN_ROUTE_PREFIXES = [
  '/attend',
  '/agenda',
  '/agenda-display',
  '/speakers',
  '/partners',
  '/exhibition',
  '/networking',
  '/sponsorship-enquiry',
  '/speaker-enquiry',
  '/media-enquiry',
  '/association-enquiry',
  '/general-enquiry',
  '/sponsor-onboarding',
  '/speaker-onboarding',
  '/association-onboarding',
  '/association-partner-onboarding',
  '/session-tracker',
  '/home-v2',
  '/home-v3',
];

const OFFICIAL_SITE_RE = /^https?:\/\/(?:www\.)?worldaishow\.com\/mumbai\/enterprise(\/.*)?$/i;
const MOUNT_PREFIX = APP_MOUNT_BASE.replace(/\/+$/, '');

export function normalizePathname(rawPath: string): string {
  if (!rawPath) return '/';
  let path = rawPath.split('?')[0].split('#')[0].trim();

  if (MOUNT_PREFIX && path.toLowerCase().startsWith(MOUNT_PREFIX.toLowerCase())) {
    const remainder = path.slice(MOUNT_PREFIX.length);
    if (!remainder || remainder.startsWith('/')) {
      path = remainder || '/';
    }
  }

  path = path.replace(/^\/mumbai\/enterprise(?=\/|$)/i, '');
  if (!path.startsWith('/')) {
    path = `/${path}`;
  }
  if (path.length > 1) {
    path = path.replace(/\/+$/, '');
  }
  return path || '/';
}

export function buildBrowserUrl(routePath: string, hash = ''): string {
  const cleanRoute = normalizePathname(routePath);
  const fullPath =
    cleanRoute === '/'
      ? MOUNT_PREFIX
        ? `${MOUNT_PREFIX}/`
        : '/'
      : `${MOUNT_PREFIX}${cleanRoute}`;
  return `${fullPath}${hash}`;
}

/**
 * Resolves an href (local path or worldaishow.com/mumbai/enterprise/* URL)
 * to a local route `{ pathname, hash }` if it belongs to this application.
 */
export function resolveInternalHref(href: string | null | undefined): { pathname: string; hash: string } | null {
  if (!href) return null;
  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:') || trimmed.startsWith('javascript:')) {
    return null;
  }

  if (trimmed.startsWith('#')) {
    return { pathname: '', hash: trimmed };
  }

  const officialMatch = trimmed.match(OFFICIAL_SITE_RE);
  if (officialMatch) {
    const rest = officialMatch[1] || '/';
    const [pathPart, hashPart] = rest.split('#');
    return {
      pathname: normalizePathname(pathPart || '/'),
      hash: hashPart ? `#${hashPart}` : '',
    };
  }

  if (/^(https?:|\/\/)/i.test(trimmed)) {
    return null;
  }

  const [pathPart, hashPart] = trimmed.split('#');
  const normalized = normalizePathname(pathPart || '/');
  if (
    normalized === '/' ||
    KNOWN_ROUTE_PREFIXES.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`))
  ) {
    return {
      pathname: normalized,
      hash: hashPart ? `#${hashPart}` : '',
    };
  }

  return null;
}

function getInitialLocation(): { pathname: string; hash: string } {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '' };
  }
  try {
    const saved = window.sessionStorage.getItem('wais_spa_redirect');
    if (saved) {
      window.sessionStorage.removeItem('wais_spa_redirect');
      const [pathPart, hashPart] = saved.split('#');
      const normalized = normalizePathname(pathPart || '/');
      const nextHash = hashPart ? `#${hashPart}` : '';
      window.history.replaceState({}, '', buildBrowserUrl(normalized, nextHash));
      return { pathname: normalized, hash: nextHash };
    }
  } catch {
    // Ignore storage access restrictions
  }
  return {
    pathname: normalizePathname(window.location.pathname),
    hash: window.location.hash,
  };
}

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  hash: '',
  navigate: () => {},
});

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => getInitialLocation(), []);
  const [pathname, setPathname] = useState<string>(initial.pathname);
  const [hash, setHash] = useState<string>(initial.hash);

  useEffect(() => {
    const syncFromWindow = () => {
      setPathname(normalizePathname(window.location.pathname));
      setHash(window.location.hash);
    };
    window.addEventListener('popstate', syncFromWindow);
    window.addEventListener('hashchange', syncFromWindow);
    return () => {
      window.removeEventListener('popstate', syncFromWindow);
      window.removeEventListener('hashchange', syncFromWindow);
    };
  }, []);

  const scrollToTarget = useCallback((targetHash: string) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (targetHash) {
      const id = targetHash.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const resolved = resolveInternalHref(to);
      if (!resolved) {
        window.location.href = to;
        return;
      }

      const nextPath = resolved.pathname || pathname;
      const nextHash = resolved.hash;
      const nextUrl = buildBrowserUrl(nextPath, nextHash);

      if (nextPath !== pathname || nextHash !== hash) {
        window.history.pushState({}, '', nextUrl);
        setPathname(nextPath);
        setHash(nextHash);
      }

      scrollToTarget(nextHash);
    },
    [pathname, hash, scrollToTarget]
  );

  // Intercept internal links & untouched home-page OFFICIAL_LINKS seamlessly in-app
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#')) return;

      const resolved = resolveInternalHref(rawHref);
      if (!resolved) return;

      event.preventDefault();
      navigate(`${resolved.pathname}${resolved.hash}`);
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [navigate]);

  const value = useMemo(
    () => ({ pathname, hash, navigate }),
    [pathname, hash, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const AppLink: React.FC<AppLinkProps> = ({ to, onClick, target, rel, children, ...rest }) => {
  const { navigate } = useRouter();
  const resolved = resolveInternalHref(to);
  const isExternal = !resolved && /^https?:\/\//i.test(to);
  const href = resolved ? buildBrowserUrl(resolved.pathname || '/', resolved.hash) : to;
  const effectiveTarget = target ?? (isExternal ? '_blank' : undefined);
  const effectiveRel = rel ?? (effectiveTarget === '_blank' ? 'noopener noreferrer' : undefined);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    if (resolved) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <a href={href} target={effectiveTarget} rel={effectiveRel} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
