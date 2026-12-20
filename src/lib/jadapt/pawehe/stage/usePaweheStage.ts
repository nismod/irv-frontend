import { useRef, type RefObject } from 'react';

import type { StagePresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';
import {
  useOpaquePaneChrome,
  useRegisterOpaquePaneChromeDefaults,
  type OpaquePaneChrome,
  type OpaquePaneChromeDefaults,
} from '@/lib/pawehe/session/useOpaquePaneChrome';
import { useRouteDrawerChrome } from '@/lib/pawehe/session/useRouteDrawerChrome';
import { useStageViewportChrome } from '@/lib/pawehe/stage/stageViewportChrome';
import { useStageMapPadding } from '@/lib/pawehe/stage/useStageMapPadding';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import { ZERO_MAP_PADDING, type MapPadding } from '@/lib/portolano/viewport/mapPadding';

/** Which portolano camera cell this mount uses. Default `layout-aware`. */
export type PaweheCameraLayout = 'layout-aware' | 'layout-agnostic';

type UsePaweheStageOptions<T extends string> = {
  scope: RouteSessionScope;
  drawerParam: RouteSessionParamDef<T>;
  scrollDrawers: ReadonlySet<T>;
  mapRef: BaseMapRef;
  /** When false, padding ignores the pane even if chrome says it is open. */
  hasOpaquePane?: boolean;
  /** Seed for this scope's pane chrome before the first write. */
  opaquePaneDefaults?: OpaquePaneChromeDefaults;
  initialDrawerOpen?: boolean;
  cameraLayout?: PaweheCameraLayout;
};

/**
 * Drawer fields for mukhda `StageDashboard`.
 * Spread onto the shell; compose opaque / slot chrome via `SplitPanel` in
 * `overlayBesideSidebar` (not on the shell).
 */
export type PaweheStageDashboardProps<T extends string> = {
  presentation: StagePresentation;
  activeDrawer: T;
  drawerOpen: boolean;
  animate: boolean;
  onDrawerChange: (drawer: T) => void;
};

type UsePaweheStageResult<T extends string> = {
  /** Spread onto `StageDashboard` for drawer chrome only. */
  dashboard: PaweheStageDashboardProps<T>;
  /**
   * Pass to `SplitPanel` `slotViewportRef` for hole measure.
   * Owned here so padding and the overlay stay on one ref.
   */
  slotViewportRef: RefObject<HTMLDivElement | null>;
  /**
   * Pass to portolano `BaseMap` `padding`.
   * Zero when `cameraLayout` is `layout-agnostic`.
   */
  mapPadding: MapPadding;
  /**
   * Seed then live hole inset. Place search bakes this with
   * `visible-viewport` when `BaseMap` padding is zero.
   */
  holePadding: MapPadding;
  /** Live hole inset. Zero until `mapPaddingReady`. */
  measuredMapPadding: MapPadding;
  /** True after the map container and the hole have both been measured. */
  mapPaddingReady: boolean;
  setDrawerOpen: (next: boolean | ((previous: boolean) => boolean)) => void;
  /**
   * Pass open, placement, and size onto `SplitPanel` when building a custom
   * tree (`overlayBesideSidebar={<SplitPanel … />}`).
   */
  pane: OpaquePaneChrome;
};

/**
 * Advanced escape: session drawer chrome, opaque-pane chrome, SlotFrame measure,
 * and MapLibre padding.
 *
 * Prefer `PaweheStage` for product routes and Storybook. Use this only when
 * you need a custom stage tree or chrome without a map. Wire:
 * - `dashboard` → `StageDashboard`
 * - `pane` + `slotViewportRef` → `SplitPanel` in `overlayBesideSidebar`
 *
 * Both camera cells still measure the hole. Only `layout-aware` writes it to
 * `BaseMap` — see portolano `executeCameraCommand` LayoutAware / LayoutAgnostic.
 */
export function usePaweheStage<T extends string>({
  scope,
  drawerParam,
  scrollDrawers,
  mapRef,
  hasOpaquePane = false,
  opaquePaneDefaults,
  initialDrawerOpen = true,
  cameraLayout = 'layout-aware',
}: UsePaweheStageOptions<T>): UsePaweheStageResult<T> {
  useRegisterOpaquePaneChromeDefaults(scope, opaquePaneDefaults);
  const slotViewportRef = useRef<HTMLDivElement | null>(null);
  const pane = useOpaquePaneChrome(scope);
  const viewport = useStageViewportChrome(pane.placement);

  const { activeDrawer, drawerOpen, setDrawerOpen, animate, onDrawerChange, presentation } =
    useRouteDrawerChrome({
      scope,
      drawerParam,
      scrollDrawers,
      initialDrawerOpen,
    });

  const { mapPadding, measuredPadding, ready } = useStageMapPadding({
    mapRef,
    viewportRef: slotViewportRef,
    trackingActive: animate,
    chrome: {
      presentation,
      drawerOpen,
      opaqueOpen: hasOpaquePane && pane.open,
      opaquePlacement: viewport.placement,
      opaqueWidthPx: pane.widthPx,
      opaqueHeightPx: pane.heightPx,
      sheet: viewport.sheet,
    },
  });

  const layoutAgnostic = cameraLayout === 'layout-agnostic';

  return {
    dashboard: {
      presentation,
      activeDrawer,
      drawerOpen,
      animate,
      onDrawerChange,
    },
    slotViewportRef,
    mapPadding: layoutAgnostic ? ZERO_MAP_PADDING : mapPadding,
    holePadding: mapPadding,
    measuredMapPadding: measuredPadding,
    mapPaddingReady: ready,
    setDrawerOpen,
    pane,
  };
}
