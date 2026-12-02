import type { PaweheCameraLayout } from '@/lib/pawehe/stage/usePaweheStage';
import type { CameraFraming } from '@/lib/portolano/camera/cameraCommandTypes';
import type { MapPadding } from '@/lib/portolano/viewport/mapPadding';

/**
 * Framing for chrome-aware camera moves (place search, fit-to-bounds).
 *
 * - `map-surface` — use when `BaseMap` already has the hole as persistent padding
 *   (`layout-aware`).
 * - `visible-viewport` plus `viewportPadding` — use when map padding is zero
 *   (`layout-agnostic`); bake the measured hole into center/zoom.
 */
export type StageCameraFramingProps =
  | {
      framing: Extract<CameraFraming, 'map-surface'>;
      viewportPadding?: undefined;
    }
  | {
      framing: Extract<CameraFraming, 'visible-viewport'>;
      viewportPadding: MapPadding;
    };

/**
 * Picks framing for place search and fit-to-bounds from the active camera cell.
 * Zoom ± always stays `map-surface` — relative steps must not bake the hole.
 */
export function stageCameraFraming(
  cameraLayout: PaweheCameraLayout,
  holePadding: MapPadding,
): StageCameraFramingProps {
  return cameraLayout === 'layout-agnostic'
    ? { framing: 'visible-viewport', viewportPadding: holePadding }
    : { framing: 'map-surface' };
}
