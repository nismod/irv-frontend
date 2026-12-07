import type { ReactNode } from 'react';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { RouteSessionParamsUrlSync } from '@/lib/pawehe/session/RouteSessionParamsUrlSync';
import type { RouteSessionParamListItem } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

type RouteSessionProps = {
  /** Isolates session keys across routes / stories (`{scope}:{paramKey}`). */
  scope: RouteSessionScope;
  /** Scalar params to mirror to the URL (e.g. drawer). Empty skips URL sync. */
  params?: readonly RouteSessionParamListItem[];
  children: ReactNode;
};

/**
 * Mounts URL sync for route session params. Does not render chrome.
 *
 * Prefer `PaweheStage` for product routes (it mounts this internally).
 * Advanced: wrap a custom tree, then use session/map escape hooks.
 *
 * Requires a parent `PaweheProvider` and a react-router ancestor (app router
 * or Storybook `MemoryRouter`). In Storybook, omit `params` or pass
 * `syncUrl={false}` on `PaweheStage` when URL mirroring is not under test.
 * Multi-param lists share one batched URL writer (no per-key navigate races).
 */
export function RouteSession({ scope, params = [], children }: RouteSessionProps) {
  return (
    <>
      {params.length > 0 ? <RouteSessionParamsUrlSync scope={scope} params={params} /> : null}
      {children}
    </>
  );
}
