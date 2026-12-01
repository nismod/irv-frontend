import { ZoomInButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/ZoomInButton';
import { ZoomOutButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/zoom/ZoomOutButton';
import { executeCameraCommand } from '@/lib/portolano/camera/executeCameraCommand';
import { zoomStepTarget, type ZoomStepDirection } from '@/lib/portolano/camera/zoomStep';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

const ZOOM_STEP_DURATION_MS = 200;

type StageZoomControlProps = {
  mapRef: BaseMapRef;
};

function zoomByStep(mapRef: BaseMapRef, direction: ZoomStepDirection) {
  const map = mapRef.current?.getMap() ?? null;
  if (!map) {
    return;
  }

  executeCameraCommand({
    map,
    framing: 'map-surface',
    command: {
      type: 'ease-to',
      target: { zoom: zoomStepTarget(map.getZoom(), direction) },
      motion: { kind: 'fixed-duration', durationMs: ZOOM_STEP_DURATION_MS },
    },
  });
}

/** Zoom in by one level. Uses `framing: "map-surface"` so persistent padding is not baked twice. */
export function StageZoomInControl({ mapRef }: StageZoomControlProps) {
  return <ZoomInButton onClick={() => zoomByStep(mapRef, 'in')} />;
}

/** Zoom out by one level. Uses `framing: "map-surface"` so persistent padding is not baked twice. */
export function StageZoomOutControl({ mapRef }: StageZoomControlProps) {
  return <ZoomOutButton onClick={() => zoomByStep(mapRef, 'out')} />;
}
