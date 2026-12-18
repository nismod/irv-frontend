import { DRAWER_PARAM_KEY } from '@/lib/pawehe/session/drawerParam';
import { LAYERS_PARAM_KEY, parseVisibleLayers } from '@/lib/pawehe/session/layersParam';
import { serializeRouteSessionParamForUrl } from '@/lib/pawehe/session/routeSessionParamSyncLogic';
import { replaceSearchParams } from '@/lib/pawehe/session/searchParamUrl';

import { nationalDrawerParam } from '@/pages/national/catalogue/nationalDrawers';
import {
  nationalDrawerForLayer,
  nationalLayersParam,
  nationalLayerVisibilityPolicy,
  type NationalLayerId,
} from '@/pages/national/catalogue/nationalLayers';

/**
 * Href that opens the layer’s overlay drawer and selects it in `?layers=`.
 * Preserves unrelated query keys (`admin`, …). Omits `drawer` / `layers` when
 * they match session defaults (same omit rules as URL sync).
 */
export function nationalLayerOverlayHref(
  pathname: string,
  searchParams: URLSearchParams | string,
  layerId: NationalLayerId,
): string {
  const current =
    typeof searchParams === 'string' ? new URLSearchParams(searchParams) : searchParams;

  const drawer = nationalDrawerForLayer(layerId);
  const base = nationalLayerVisibilityPolicy.normalize(
    parseVisibleLayers(current.get(LAYERS_PARAM_KEY)) ?? [],
  );
  const layers = nationalLayerVisibilityPolicy.normalize(
    nationalLayerVisibilityPolicy.setVisible(base, layerId, true),
  );

  return replaceSearchParams(pathname, current, {
    [DRAWER_PARAM_KEY]: serializeRouteSessionParamForUrl(nationalDrawerParam, drawer),
    [LAYERS_PARAM_KEY]: serializeRouteSessionParamForUrl(nationalLayersParam, layers),
  });
}
