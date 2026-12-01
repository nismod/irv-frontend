/**
 * Mirrors scalar route session params to URL query keys while mounted.
 * Session truth lives in route session atoms; rules in
 * `routeSessionParamSyncLogic`:
 * - Mount (`resolveRouteSessionParamMountSync`): absent omit-default key +
 *   non-default session → restore URL (resistant session).
 * - Live hydrate (`shouldHydrateRouteSessionParamFromUrl`): Back/Link; absent
 *   omit-default key means default so overview Map → Back works.
 * Live hydrate is content-gated in `useRouteUrlSyncEffects` so duplicate
 * search content cannot wipe session before a mount restore lands.
 *
 * Requires a parent react-router (Storybook `MemoryRouter` or the app router).
 * Writes use replace-only history via `useRouteUrlReplace`.
 */

import { useSearchParams } from 'react-router-dom';

import {
  getRouteSessionParam,
  routeSessionParamKey,
  usePaweheStore,
  useRouteSessionParamValue,
  type RouteSessionScope,
} from '@/lib/pawehe/session/routeSessionParamAtoms';
import {
  normalizeRouteSessionParam,
  resolveRouteSessionParamMountSync,
  serializeRouteSessionParamForUrl,
  shouldHydrateRouteSessionParamFromUrl,
  shouldSyncRouteSessionParamToUrl,
  type RouteSessionParamListItem,
} from '@/lib/pawehe/session/routeSessionParamSyncLogic';
import { useRouteUrlReplace } from '@/lib/pawehe/session/useRouteUrlReplace';
import { useRouteUrlSyncEffects } from '@/lib/pawehe/session/useRouteUrlSyncEffects';

type RouteSessionParamsUrlSyncProps = {
  scope: RouteSessionScope;
  params: readonly RouteSessionParamListItem[];
};

function RouteSessionParamUrlSync({
  scope,
  def,
}: {
  scope: RouteSessionScope;
  def: RouteSessionParamListItem;
}) {
  const store = usePaweheStore();
  const [searchParams] = useSearchParams();
  const replaceUrl = useRouteUrlReplace();
  const [sessionValue, setSessionValue] = useRouteSessionParamValue(
    scope,
    def.key,
    def.defaultValue,
  );

  useRouteUrlSyncEffects({
    mountSync: () => {
      const urlValue = normalizeRouteSessionParam(searchParams.get(def.key), def);
      const sessionAtMount = getRouteSessionParam(scope, def.key, def.defaultValue, store);
      const action = resolveRouteSessionParamMountSync(
        def,
        searchParams.has(def.key),
        urlValue,
        sessionAtMount,
      );

      if (action.type === 'hydrate-session-from-url') {
        setSessionValue(action.value);
      } else if (action.type === 'restore-url-from-session') {
        replaceUrl({
          [def.key]: serializeRouteSessionParamForUrl(def, action.value),
        });
      }
    },
    sessionValue,
    syncSessionToUrl: () => {
      const sessionAtSync = getRouteSessionParam(scope, def.key, def.defaultValue, store);
      const urlValue = normalizeRouteSessionParam(searchParams.get(def.key), def);

      if (shouldSyncRouteSessionParamToUrl(def, sessionAtSync, urlValue)) {
        replaceUrl({
          [def.key]: serializeRouteSessionParamForUrl(def, sessionAtSync),
        });
      }
    },
    hydrateSessionFromUrl: () => {
      const sessionAtSync = getRouteSessionParam(scope, def.key, def.defaultValue, store);
      const urlValue = normalizeRouteSessionParam(searchParams.get(def.key), def);

      if (
        shouldHydrateRouteSessionParamFromUrl(
          searchParams.has(def.key),
          def,
          sessionAtSync,
          urlValue,
        )
      ) {
        setSessionValue(urlValue);
      }
    },
  });

  return null;
}

/** Mirrors scalar route session params (`?drawer=`, …) while mounted. */
export function RouteSessionParamsUrlSync({ scope, params }: RouteSessionParamsUrlSyncProps) {
  return (
    <>
      {params.map((def) => (
        <RouteSessionParamUrlSync
          key={routeSessionParamKey(scope, def.key)}
          scope={scope}
          def={def}
        />
      ))}
    </>
  );
}
