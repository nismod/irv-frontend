import { useEffect, useEffectEvent, useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

type RouteUrlSyncEffectsOptions<TSession> = {
  /** One-shot mount hydrate/restore. Remount via React `key` to re-run. */
  mountSync: () => void;
  sessionValue: TSession;
  syncSessionToUrl: () => void;
  hydrateSessionFromUrl: () => void;
};

/**
 * Mount hydrate/restore plus session↔URL mirroring while the route is mounted.
 *
 * - Mount layout effect (`[]`): one-shot mount sync. Parent remounts this
 *   hook's owner with `key={routeSessionParamKey(scope, def.key)}` when the
 *   param identity changes — that is the mount gate (no `mountDeps` list).
 * - `sessionValue` effect: push session changes to the URL after mount.
 * - Search-content effect: live Back/forward / Link hydrate from the URL
 *   (including absent omit-default keys → session default).
 *
 * Callbacks are read via `useEffectEvent` so live effects depend only on
 * session/URL data, not callback identity.
 *
 * `mountHydratedRef` blocks the two live effects until mount sync completes.
 * Live hydrate is gated by query **content** (`toString()`), not
 * `searchParams` object identity: duplicate identities with the same query
 * (common while an async mount `navigate(..., { replace: true })` is still
 * pending) do not re-hydrate. A real query change — restored keys landing, or
 * Back to a clean overview URL — still hydrates.
 */
export function useRouteUrlSyncEffects<TSession>({
  mountSync,
  sessionValue,
  syncSessionToUrl,
  hydrateSessionFromUrl,
}: RouteUrlSyncEffectsOptions<TSession>) {
  const mountHydratedRef = useRef(false);
  const lastSeenSearchRef = useRef<string | null>(null);
  const [searchParams] = useSearchParams();
  const searchContent = searchParams.toString();

  const onMountSync = useEffectEvent(mountSync);
  const onSyncSessionToUrl = useEffectEvent(syncSessionToUrl);
  const onHydrateSessionFromUrl = useEffectEvent(hydrateSessionFromUrl);
  const readSearchContent = useEffectEvent(() => searchContent);

  useLayoutEffect(() => {
    mountHydratedRef.current = false;
    onMountSync();
    // Snapshot the pre-restore query so identical follow-up content is ignored.
    lastSeenSearchRef.current = readSearchContent();
  }, []);

  useEffect(() => {
    mountHydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!mountHydratedRef.current) {
      return;
    }

    onSyncSessionToUrl();
  }, [sessionValue]);

  useEffect(() => {
    if (!mountHydratedRef.current) {
      return;
    }

    if (searchContent === lastSeenSearchRef.current) {
      return;
    }

    lastSeenSearchRef.current = searchContent;
    onHydrateSessionFromUrl();
  }, [searchContent]);
}
