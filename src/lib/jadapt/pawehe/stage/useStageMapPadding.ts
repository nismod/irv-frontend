import { useMemo, type RefObject } from 'react';

import {
  estimateStageMapPadding,
  type StageMapPaddingChrome,
} from '@/lib/pawehe/stage/estimateStageMapPadding';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import { ZERO_MAP_PADDING, type MapPadding } from '@/lib/portolano/viewport/mapPadding';
import { useViewportPadding } from '@/lib/portolano/viewport/useViewportPadding';

type UseStageMapPaddingOptions = {
  mapRef: BaseMapRef;
  /** SlotFrame viewport hole from `StageDashboard` `slotViewportRef`. */
  viewportRef: RefObject<HTMLElement | null>;
  chrome: StageMapPaddingChrome;
  /**
   * Remeasure every frame while chrome CSS size is transitioning.
   * ResizeObserver ticks alone can be sparse mid-transition.
   * Does not remount the observer or fall back to the seed estimate.
   */
  trackingActive?: boolean;
};

export type StageMapPadding = {
  /** Pass to `BaseMap`. Seed until the hole is measured, then the live inset. */
  mapPadding: MapPadding;
  /** Live hole inset once `ready`; zero before that. */
  measuredPadding: MapPadding;
  /** True after the map container and the hole have both been measured. */
  ready: boolean;
};

/**
 * Stage-dashboard MapLibre padding: seed from chrome geometry, then live measure.
 *
 * Portolano cells: `executeCameraCommand` LayoutAware / LayoutAgnostic.
 * Write `mapPadding` to `BaseMap` only in the layout-aware cell — then
 * commands must use `framing: "map-surface"` (`visible-viewport` would
 * double-pad). The layout-agnostic cell keeps `BaseMap` padding at zero
 * and still uses this measure as `viewportPadding` for place search.
 * `ready` distinguishes "not measured yet" from a hole that fills the map.
 *
 * Prefer `PaweheStage` for product routes — this hook is the padding-only
 * escape hatch when chrome is already owned elsewhere.
 */
export function useStageMapPadding({
  mapRef,
  viewportRef,
  chrome,
  trackingActive = false,
}: UseStageMapPaddingOptions): StageMapPadding {
  const {
    presentation,
    drawerOpen,
    opaqueOpen,
    opaquePlacement,
    opaqueWidthPx,
    opaqueHeightPx,
    sheet,
  } = chrome;
  const seed = useMemo(
    () =>
      estimateStageMapPadding({
        presentation,
        drawerOpen,
        opaqueOpen,
        opaquePlacement,
        opaqueWidthPx,
        opaqueHeightPx,
        sheet,
      }),
    [presentation, drawerOpen, opaqueOpen, opaquePlacement, opaqueWidthPx, opaqueHeightPx, sheet],
  );

  const { padding: measured, ready } = useViewportPadding({
    mapRef,
    viewportRef,
    // Scroll presentation unmounts SlotFrame + stage; restart observe on return.
    remountKey: presentation,
    trackingActive,
  });

  // Scroll has no map hole — never keep a stale overlay measure.
  if (presentation === 'scroll') {
    return {
      mapPadding: seed,
      measuredPadding: ZERO_MAP_PADDING,
      ready: false,
    };
  }

  // Seed until the hole has been measured, including a real zero inset.
  return {
    mapPadding: ready ? measured : seed,
    measuredPadding: ready ? measured : ZERO_MAP_PADDING,
    ready,
  };
}
