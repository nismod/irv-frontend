import type { StagePresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';
import { mukStageCssVars } from '@/lib/mukhda/styles/stageDimensions';
import { readCssLengthPx } from '@/lib/pawehe/stage/readCssLengthPx';
import { ZERO_MAP_PADDING, type MapPadding } from '@/lib/portolano/viewport/mapPadding';

/**
 * Fallback lengths when CSS vars are unset (SSR / first paint).
 * Match `--muk-stage-size-rail-width` / `--muk-stage-size-sidebar-width`
 * in mukhda `tokens.css`.
 */
const FALLBACK_RAIL_WIDTH = '3rem';
const FALLBACK_SIDEBAR_WIDTH = '32rem';

/** Controlled stage chrome used to seed MapLibre padding before live measure. */
export type StageMapPaddingChrome = {
  presentation: StagePresentation;
  drawerOpen: boolean;
  opaqueOpen: boolean;
  opaquePlacement: SplitPanelPlacement;
  opaqueWidthPx: number;
  opaqueHeightPx: number;
  /** Sidebar is an overlay sheet and does not inset the map. */
  sheet?: boolean;
};

function readStageChromeWidthPx(cssVar: string, fallback: string): number {
  if (typeof window !== 'undefined') {
    const raw = window.getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    if (raw) {
      const px = readCssLengthPx(raw);
      if (Number.isFinite(px)) {
        return px;
      }
    }
  }

  return readCssLengthPx(fallback);
}

/**
 * First-paint MapLibre padding from stage-dashboard chrome geometry.
 *
 * The layout-aware cell writes this (then the live measure) to `BaseMap`.
 * The layout-agnostic cell still uses it as a search bake seed until the
 * hole is measured.
 */
export function estimateStageMapPadding(chrome: StageMapPaddingChrome): MapPadding {
  if (chrome.presentation === 'scroll') {
    return ZERO_MAP_PADDING;
  }

  const left = chrome.sheet
    ? 0
    : chrome.drawerOpen
      ? readStageChromeWidthPx(mukStageCssVars.sidebarWidth, FALLBACK_SIDEBAR_WIDTH)
      : readStageChromeWidthPx(mukStageCssVars.railWidth, FALLBACK_RAIL_WIDTH);

  const opaqueOpen = chrome.opaqueOpen;
  const right =
    opaqueOpen && chrome.opaquePlacement === 'right' && chrome.opaqueWidthPx > 0
      ? chrome.opaqueWidthPx
      : 0;
  const bottom =
    opaqueOpen && chrome.opaquePlacement === 'bottom' && chrome.opaqueHeightPx > 0
      ? chrome.opaqueHeightPx
      : 0;

  return {
    top: 0,
    right,
    bottom,
    left,
  };
}
