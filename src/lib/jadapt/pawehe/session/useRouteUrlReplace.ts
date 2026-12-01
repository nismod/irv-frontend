import { startTransition, useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import { replaceSearchParams } from '@/lib/pawehe/session/searchParamUrl';

/** Skip URL writes after client navigation away from the hook's route. */
function isStillOnPathname(pathname: string): boolean {
  if (typeof window === 'undefined') {
    return true;
  }

  return window.location.pathname === pathname;
}

/**
 * Batched search-param writer via `navigate(..., { replace: true })`.
 *
 * Multiple calls in the same React turn merge into one pending map; a layout
 * effect flushes once with the latest pathname/search. History is replace-only
 * so drawer/session toggles do not pollute the Back stack. Session remains the
 * source of truth; the URL is a mirror.
 */
export function useRouteUrlReplace() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const pendingUpdatesRef = useRef<Record<string, string | null>>({});
  const [flushEpoch, setFlushEpoch] = useState(0);

  useLayoutEffect(() => {
    if (flushEpoch === 0) {
      return;
    }

    const pending = pendingUpdatesRef.current;
    pendingUpdatesRef.current = {};

    if (Object.keys(pending).length === 0) {
      return;
    }

    if (!isStillOnPathname(pathname)) {
      return;
    }

    const url = replaceSearchParams(pathname, searchParams, pending);

    startTransition(() => {
      navigate(url, { replace: true });
    });
  }, [flushEpoch, pathname, searchParams, navigate]);

  return useCallback((updates: Record<string, string | null>) => {
    pendingUpdatesRef.current = {
      ...pendingUpdatesRef.current,
      ...updates,
    };
    setFlushEpoch((epoch) => epoch + 1);
  }, []);
}
