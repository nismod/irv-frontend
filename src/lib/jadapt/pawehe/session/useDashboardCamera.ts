import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';

import {
  dashboardCameraClearEpochAtom,
  dashboardCamerasAtom,
  setDashboardCameraAtom,
  type DashboardCamera,
} from '@/lib/pawehe/session/dashboardCameraAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

const MOVE_END_PERSIST_MS = 300;

type UseDashboardCameraOptions = {
  scope: RouteSessionScope;
  mapRef: BaseMapRef;
  /** False while the map is unmounted (scroll presentation). */
  active?: boolean;
  /**
   * When false, ignore the stored view (fit opening bounds).
   * The caller clears on geography change. Default true.
   */
  restore?: boolean;
};

/**
 * One view per dashboard scope. Restore when a view exists and `restore`
 * is true. The caller discards the slot when geography changes.
 * Not URL-mirrored.
 */
export function useDashboardCamera({
  scope,
  mapRef,
  active = true,
  restore = true,
}: UseDashboardCameraOptions): {
  restoredViewState: DashboardCamera | undefined;
} {
  const cameras = useAtomValue(dashboardCamerasAtom);
  const clearEpochs = useAtomValue(dashboardCameraClearEpochAtom);
  const setCamera = useSetAtom(setDashboardCameraAtom);
  const stored = cameras[scope];
  const clearEpoch = clearEpochs[scope] ?? 0;
  const restoredViewState = restore ? stored : undefined;

  useEffect(() => {
    if (!active) {
      return;
    }

    let cancelled = false;
    let frameId = 0;
    let persistTimeout: number | undefined;
    let detachMoveEnd: (() => void) | undefined;

    const attachPersist = () => {
      if (cancelled) {
        return;
      }

      const map = mapRef.current?.getMap();
      if (!map?.loaded()) {
        frameId = window.requestAnimationFrame(attachPersist);
        return;
      }

      const persist = () => {
        const center = map.getCenter();
        setCamera({
          scope,
          camera: {
            longitude: center.lng,
            latitude: center.lat,
            zoom: map.getZoom(),
          },
        });
      };

      const onMoveEnd = () => {
        if (persistTimeout !== undefined) {
          window.clearTimeout(persistTimeout);
        }

        persistTimeout = window.setTimeout(persist, MOVE_END_PERSIST_MS);
      };

      map.on('moveend', onMoveEnd);
      detachMoveEnd = () => {
        map.off('moveend', onMoveEnd);
      };
    };

    attachPersist();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);

      if (persistTimeout !== undefined) {
        window.clearTimeout(persistTimeout);
      }

      detachMoveEnd?.();
    };
  }, [active, clearEpoch, mapRef, scope, setCamera]);

  return { restoredViewState };
}
