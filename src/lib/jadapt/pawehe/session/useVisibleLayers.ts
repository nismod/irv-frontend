import { useCallback } from 'react';

import type { VisibleLayers } from '@/lib/pawehe/session/layersParam';
import type { LayerVisibilityPolicy } from '@/lib/pawehe/session/layerVisibilityPolicy';
import {
  useRouteSessionParam,
  type RouteSessionScope,
} from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

/**
 * Visible layer ids for one route scope.
 * Writes go through `policy`, so exclusivity stays with the route that built it.
 */
export function useVisibleLayers(
  scope: RouteSessionScope,
  def: RouteSessionParamDef<VisibleLayers>,
  policy: LayerVisibilityPolicy,
) {
  const [layers, setLayers] = useRouteSessionParam(scope, def);

  const setVisible = useCallback(
    (id: string, visible: boolean) => {
      setLayers((previous) => policy.normalize(policy.setVisible(previous, id, visible)));
    },
    [policy, setLayers],
  );

  return { layers, setVisible } as const;
}
