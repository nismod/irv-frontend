import { startTransition, useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import { replaceSearchParams } from '@/lib/pawehe/session/searchParamUrl';

/** Merged search-param updates; `null` deletes a key. */
export type RouteUrlReplace = (updates: Record<string, string | null>) => void;

function searchParamsFromUrl(url: string): URLSearchParams {
  const queryIndex = url.indexOf('?');
  return new URLSearchParams(queryIndex === -1 ? '' : url.slice(queryIndex + 1));
}

/**
 * Batched search-param writer via `navigate(..., { replace: true })`.
 *
 * Mount **one** instance per `RouteSessionParamsUrlSync` tree and pass the
 * returned function to each param child so simultaneous restores (drawer +
 * layers, …) merge into a single replace. Multiple calls in the same React
 * turn coalesce via the pending map; a layout effect flushes once.
 *
 * After each flush the location ref is seeded from the pending URL so a later
 * write before react-router re-renders builds on those keys instead of a stale
 * query. Location is also mirrored from the router so flush does not re-run on
 * every `searchParams` identity change — only when a write is scheduled.
 * Writes are skipped if the **router** pathname changed since the batch was
 * opened (do not use `window.location` — MemoryRouter in Storybook keeps the
 * iframe path). History is replace-only so session toggles do not pollute Back.
 */
export function useRouteUrlReplace(): RouteUrlReplace {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const pendingUpdatesRef = useRef<Record<string, string | null>>({});
  const pendingPathRef = useRef<string | null>(null);
  const locationRef = useRef({ pathname, searchParams });
  const [flushEpoch, setFlushEpoch] = useState(0);

  useLayoutEffect(() => {
    locationRef.current = { pathname, searchParams };
  }, [pathname, searchParams]);

  useLayoutEffect(() => {
    if (flushEpoch === 0) {
      return;
    }

    const pending = pendingUpdatesRef.current;
    pendingUpdatesRef.current = {};
    const scheduledPath = pendingPathRef.current;
    pendingPathRef.current = null;

    if (Object.keys(pending).length === 0 || scheduledPath == null) {
      return;
    }

    const { pathname: path, searchParams: search } = locationRef.current;
    if (path !== scheduledPath) {
      return;
    }

    const url = replaceSearchParams(path, search, pending);
    locationRef.current = { pathname: path, searchParams: searchParamsFromUrl(url) };

    startTransition(() => {
      navigate(url, { replace: true });
    });
  }, [flushEpoch, navigate]);

  return useCallback((updates: Record<string, string | null>) => {
    pendingUpdatesRef.current = {
      ...pendingUpdatesRef.current,
      ...updates,
    };
    pendingPathRef.current ??= locationRef.current.pathname;
    setFlushEpoch((epoch) => epoch + 1);
  }, []);
}
