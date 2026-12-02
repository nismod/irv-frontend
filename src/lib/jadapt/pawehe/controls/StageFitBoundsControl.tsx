import { FitBoundsButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/FitBoundsButton';
import type { StageCameraFramingProps } from '@/lib/pawehe/controls/stageCameraFraming';
import {
  resolveBoundsCameraCommand,
  type BoundingBoxLike,
} from '@/lib/portolano/camera/boundsCameraPolicy';
import { executeCameraCommand } from '@/lib/portolano/camera/executeCameraCommand';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

const FIT_BOUNDS_DURATION_MS = 800;

/** Geography + zoom clamps for a fit-to-bounds control. */
export type StageFitBoundsTarget = {
  bounds: BoundingBoxLike;
  /** Do not zoom in past this (required by `resolveBoundsCameraCommand`). */
  maxZoom: number;
  /** Do not zoom out below this. Omit to leave the fit uncapped downward. */
  minZoom?: number;
};

type StageFitBoundsControlProps = {
  mapRef: BaseMapRef;
} & StageFitBoundsTarget &
  StageCameraFramingProps;

/**
 * Fit the map to caller-supplied bounds.
 *
 * Pass the same `StageCameraFramingProps` as place search (`stageCameraFraming`
 * / `PaweheStage` default stack). The control does not pick layout mode —
 * `map-surface` when the hole is persistent map padding; `visible-viewport`
 * plus hole padding when map padding is zero.
 */
export function StageFitBoundsControl({
  mapRef,
  bounds,
  maxZoom,
  minZoom,
  framing,
  viewportPadding,
}: StageFitBoundsControlProps) {
  return (
    <FitBoundsButton
      onClick={() => {
        const map = mapRef.current?.getMap() ?? null;
        if (!map) {
          return;
        }

        executeCameraCommand({
          map,
          framing,
          viewportPadding,
          command: resolveBoundsCameraCommand({
            bounds,
            maxZoom,
            minZoom,
            motion: {
              kind: 'fixed-duration',
              durationMs: FIT_BOUNDS_DURATION_MS,
            },
          }),
        });
      }}
    />
  );
}
