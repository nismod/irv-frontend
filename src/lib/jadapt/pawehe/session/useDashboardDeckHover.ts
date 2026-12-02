import { useSetAtom } from 'jotai';
import { useCallback, useEffect } from 'react';

import {
  clearDashboardHoverAtom,
  EMPTY_DASHBOARD_HOVER,
  setDashboardHoverAtom,
  type DashboardHover,
  type HoverPointer,
} from '@/lib/pawehe/session/dashboardHoverAtoms';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { DeckHoverHits } from '@/lib/portolano/interaction/collectDeckHoverHits';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

/**
 * Session snapshot from overlay hits. Empty hits become the empty hover
 * (the atom treats that as a clear).
 */
export function dashboardHoverFromDeckHits(
  hits: DeckHoverHits,
  pointer: HoverPointer | null,
): DashboardHover {
  if (!hits.exclusivePick && hits.additiveRasters.length === 0) {
    return EMPTY_DASHBOARD_HOVER;
  }

  return { ...hits, pointer };
}

export type UseDashboardDeckHoverOptions = {
  /** Live map — used to clear hover when a pan/drag starts. */
  mapRef: BaseMapRef;
  /**
   * When false, the map overlay is gone (scroll presentation). Default `true`.
   * Pointer is stage CSS pixels — invalid once the map unmounts.
   */
  active?: boolean;
};

/**
 * Overlay hover writer for one dashboard scope.
 * Pass the returned handler to `DeckLayers` `onHoverHits`. Empty hits clear
 * the slot. Write-only — does not subscribe to the snapshot.
 *
 * Clears this scope when `active` is false, the hook unmounts, or MapLibre
 * fires `dragstart`. deck.gl skips `onHover` while a pointer button is down,
 * so without that clear the last tooltip and outline would stick through a
 * pan. Camera, layers, and drawer are not cleared here.
 */
export function useDashboardDeckHover(
  scope: RouteSessionScope,
  { mapRef, active = true }: UseDashboardDeckHoverOptions,
): (hits: DeckHoverHits, pointer: HoverPointer | null) => void {
  const setDashboardHover = useSetAtom(setDashboardHoverAtom);
  const clearDashboardHover = useSetAtom(clearDashboardHoverAtom);

  useEffect(() => {
    if (!active) {
      clearDashboardHover(scope);
    }

    return () => {
      clearDashboardHover(scope);
    };
  }, [active, clearDashboardHover, scope]);

  useEffect(() => {
    if (!active) {
      return;
    }

    let cancelled = false;
    let frameId = 0;
    let detachDragStart: (() => void) | undefined;

    const attachDragStart = () => {
      if (cancelled) {
        return;
      }

      const map = mapRef.current?.getMap();
      if (!map?.loaded()) {
        frameId = window.requestAnimationFrame(attachDragStart);
        return;
      }

      const onDragStart = () => {
        clearDashboardHover(scope);
      };

      map.on('dragstart', onDragStart);
      detachDragStart = () => {
        map.off('dragstart', onDragStart);
      };
    };

    attachDragStart();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      detachDragStart?.();
    };
  }, [active, clearDashboardHover, mapRef, scope]);

  return useCallback(
    (hits: DeckHoverHits, pointer: HoverPointer | null) => {
      if (!active) {
        return;
      }

      setDashboardHover({
        scope,
        hover: dashboardHoverFromDeckHits(hits, pointer),
      });
    },
    [active, scope, setDashboardHover],
  );
}
