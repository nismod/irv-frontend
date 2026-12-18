import { useState, type ReactNode } from 'react';

import { useTheme } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';
import { StageDashboard } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/StageDashboard';
import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';
import { hasOpaquePaneContent } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneShell';
import { SplitPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/SplitPanel';
import { AttributionOverlay } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/attribution/AttributionOverlay';
import type { AttributionEntry } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/attribution/attributionTypes';
import type { SlotFrameSlots } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/SlotFrame';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { stageCameraFraming } from '@/lib/pawehe/controls/stageCameraFraming';
import type { StageFitBoundsTarget } from '@/lib/pawehe/controls/StageFitBoundsControl';
import { StageMapControlPanel } from '@/lib/pawehe/controls/StageMapControlPanel';
import type { PlaceSearchFn } from '@/lib/pawehe/geocode/searchPlaces';
import { RouteSession } from '@/lib/pawehe/session/RouteSession';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type {
  RouteSessionParamDef,
  RouteSessionParamListItem,
} from '@/lib/pawehe/session/routeSessionParamSyncLogic';
import { useDashboardBasemap } from '@/lib/pawehe/session/useDashboardBasemap';
import { useDashboardCamera } from '@/lib/pawehe/session/useDashboardCamera';
import { useDashboardDeckHover } from '@/lib/pawehe/session/useDashboardDeckHover';
import { useDashboardDeckSelection } from '@/lib/pawehe/session/useDashboardDeckSelection';
import { useDashboardSelection } from '@/lib/pawehe/session/useDashboardSelection';
import type { OpaquePaneChromeDefaults } from '@/lib/pawehe/session/useOpaquePaneChrome';
import { usePersistFeaturePaneOpen } from '@/lib/pawehe/session/usePersistFeaturePaneOpen';
import { useStageViewportChrome } from '@/lib/pawehe/stage/stageViewportChrome';
import { usePaweheStage, type PaweheCameraLayout } from '@/lib/pawehe/stage/usePaweheStage';
import { BaseMap } from '@/lib/portolano/base/BaseMap';
import {
  resolveBundledStyle,
  resolveMapChroma,
  type MapChroma,
} from '@/lib/portolano/base/styles/bundledStyle';
import { defaultBundledDefinition } from '@/lib/portolano/base/styles/defaultBundledDefinition';
import {
  openingBoundsChanged,
  openingBoundsKey,
  useOpeningBoundsFit,
} from '@/lib/portolano/camera/useOpeningBoundsFit';
import { DeckLayers } from '@/lib/portolano/deck/DeckLayers';
import type { DeckCursorState } from '@/lib/portolano/deck/DeckOverlay';
import { resolveCollectedHoverCursor } from '@/lib/portolano/interaction/resolveMapCursor';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import type { ResolveBaseMapInitialViewStateInput } from '@/lib/portolano/shared/resolveBaseMapInitialViewState';

export type { PaweheCameraLayout };

/** Resolved basemap handed to `mapChildren` when it is a function. */
export type PaweheStageMapContext = {
  /** Surface chroma for layer strokes — not the app UI theme on satellite. */
  mapChroma: MapChroma;
};

function paweheDeckCursor({ isHovering, isHoveringExclusive }: DeckCursorState) {
  return resolveCollectedHoverCursor(isHovering, isHoveringExclusive);
}

type PaweheStageMapChildren = ReactNode | ((context: PaweheStageMapContext) => ReactNode);

type PaweheStageDrawer<T extends string> =
  ReactNode | ((context: { activeDrawer: T }) => ReactNode);

type PaweheStageBaseProps<T extends string> = SlotFrameSlots & {
  /** Session key. Scoped state such as the basemap is stored under this id. */
  scope: RouteSessionScope;
  /** Drawer id definition. Mirrored to the URL when `syncUrl` is true. */
  drawerParam: RouteSessionParamDef<T>;
  /** Drawer ids that use the scroll presentation instead of the map. */
  scrollDrawers: ReadonlySet<T>;
  /**
   * When true (default), mirrors session params to the URL via `RouteSession`.
   * Set false in Storybook when URL mirroring is not under test.
   */
  syncUrl?: boolean;
  /**
   * Extra URL-synced scalars beside the drawer. Merged into the same
   * `RouteSession` list so query updates do not race.
   */
  sessionParams?: readonly RouteSessionParamListItem[];
  initialDrawerOpen?: boolean;
  /** Live map handle for camera commands. */
  mapRef: BaseMapRef;
  /**
   * When false, ignore the stored view and fit `initialBounds`.
   * Default true. A live `initialBounds` value change also fits, even when
   * restore is true. The caller clears the slot when geography changes.
   */
  restoreCamera?: boolean;
  /**
   * Floor for the live opening fit only. A small hole leaves some of the bbox
   * under chrome. Omit to leave the fit uncapped downward.
   * Constructor `initialBounds` cannot apply a floor — MapLibre has no minZoom
   * on fitBoundsOptions. Not a pinch lock — that is `minZoom`.
   */
  initialBoundsMinZoom?: number;
  /** Pinch and scroll will not go wider than this. Does not change the opening fit. */
  minZoom?: number;
  /** Pinch and scroll will not go closer than this. Does not change the opening fit. */
  maxZoom?: number;
  /**
   * Zoom one step on double-click / double-tap. Default `true`.
   * Pass `false` when double-click should not change the camera.
   */
  doubleClickZoom?: boolean;
  /**
   * When set, the default control stack mounts fit-to-bounds after zoom-out.
   * Framing follows `cameraLayout` (same as place search). Ignored when
   * `topLeft` replaces the stack.
   */
  fitBounds?: StageFitBoundsTarget;
  /**
   * Injected place search for the default control stack. Pass `searchPlaces`
   * (Nominatim adapter), a product proxy, or a story mock. Omit to hide search.
   * Ignored when `topLeft` replaces the stack.
   */
  searchPlaces?: PlaceSearchFn;
  /**
   * Deck layer slots (e.g. `StageChoroplethLayer`). The stage mounts
   * `DeckLayers` for the life of the map — do not wrap these in another overlay.
   */
  mapChildren?: PaweheStageMapChildren;
  /** Absolute HTML overlay on the map surface. */
  mapOverlay?: ReactNode;
  /**
   * Extra credit links after the resolved basemap list. Ignored when
   * `bottomLeft` replaces the bar.
   */
  additionalAttributions?: readonly AttributionEntry[];
  /**
   * Shown instead of the map when the active drawer is in `scrollDrawers`.
   * Omit on overlay-only routes.
   */
  primaryScrollPanel?: ReactNode;
  /** Drawer body. A function receives the active drawer id. */
  drawer: PaweheStageDrawer<T>;
  /** Rail sections. Each item `value` is the drawer id. */
  groups: readonly NavRailGroup<T>[];
  /** Rail items kept apart from the scrolling groups. */
  pinnedItems?: readonly NavRailItem<T>[];
  /**
   * deck.gl cursor over collected hits. Default is a pointer on exclusive
   * features and the arrow on hover-only rasters.
   * Pass a resolver when every hover should use one cursor.
   */
  getCursor?: (state: DeckCursorState) => string;
  /**
   * When true, overlay clicks write the scoped feature pin.
   * Default false — hover-only routes stay unchanged.
   */
  featureSelection?: boolean;
  /**
   * Remember opaque pane open/closed across deselect → reselect.
   * Defaults to `featureSelection`. Set false when the pane is not the
   * feature-details card — a ranking pane must stay independent.
   */
  persistFeaturePaneOpen?: boolean;
  /**
   * Opaque pane body. Pass an empty fragment to mount an empty pane.
   * Omit to leave the slot empty unless `opaqueHeader` is set. Open, edge,
   * and size come from pane chrome.
   */
  opaque?: ReactNode;
  /** Title block above the pane scroll. Mounts the pane when `opaque` is omitted. */
  opaqueHeader?: ReactNode;
  /** Seed for this scope's pane chrome before the first write. */
  opaquePaneDefaults?: OpaquePaneChromeDefaults;
  /** Drag floor for the right-edge pane. Default is the catalogue 490. */
  opaqueMinWidthPx?: number;
  /** `fixed` sits under the site header; `absolute` fills a positioned parent. */
  position?: 'fixed' | 'absolute';
  /**
   * Which portolano camera cell this mount uses. Default `layout-aware`.
   * See `executeCameraCommand` LayoutAware / LayoutAgnostic.
   */
  cameraLayout?: PaweheCameraLayout;
};

export type PaweheStageProps<T extends string> = PaweheStageBaseProps<T> &
  ResolveBaseMapInitialViewStateInput;

function resolveDrawer<T extends string>(drawer: PaweheStageDrawer<T>, activeDrawer: T): ReactNode {
  return typeof drawer === 'function' ? drawer({ activeDrawer }) : drawer;
}

function resolveMapChildren(
  mapChildren: PaweheStageMapChildren | undefined,
  context: PaweheStageMapContext,
): ReactNode {
  return typeof mapChildren === 'function' ? mapChildren(context) : mapChildren;
}

function PaweheStageView<T extends string>(props: Omit<PaweheStageProps<T>, 'syncUrl'>) {
  const {
    scope,
    drawerParam,
    scrollDrawers,
    initialDrawerOpen = true,
    mapRef,
    mapChildren,
    mapOverlay,
    additionalAttributions,
    primaryScrollPanel,
    drawer,
    groups,
    pinnedItems,
    featureSelection = false,
    persistFeaturePaneOpen,
    opaque,
    opaqueHeader,
    opaquePaneDefaults,
    opaqueMinWidthPx,
    getCursor = paweheDeckCursor,
    position = 'fixed',
    restoreCamera = true,
    initialBoundsMinZoom,
    minZoom,
    maxZoom,
    doubleClickZoom = true,
    fitBounds,
    searchPlaces,
    cameraLayout = 'layout-aware',
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    center,
  } = props;

  const hasOpaquePane = hasOpaquePaneContent(opaque, opaqueHeader);
  const {
    dashboard,
    slotViewportRef,
    mapPadding,
    holePadding,
    measuredMapPadding,
    mapPaddingReady,
    pane,
  } = usePaweheStage({
    scope,
    drawerParam,
    scrollDrawers,
    mapRef,
    hasOpaquePane,
    opaquePaneDefaults,
    initialDrawerOpen,
    cameraLayout,
  });
  const viewport = useStageViewportChrome(pane.placement);
  const initialBounds = 'initialBounds' in props ? props.initialBounds : undefined;
  const initialBoundsMaxZoom =
    'initialBoundsMaxZoom' in props ? props.initialBoundsMaxZoom : undefined;
  const overlayActive = dashboard.presentation === 'overlay';
  const layoutAware = cameraLayout === 'layout-aware';
  const initialBoundsKey = initialBounds === undefined ? null : openingBoundsKey(initialBounds);
  const [fittedBoundsKey, setFittedBoundsKey] = useState(initialBoundsKey);
  const openingBoundsStale = openingBoundsChanged(fittedBoundsKey, initialBoundsKey);

  if (initialBoundsKey === null && fittedBoundsKey !== null) {
    setFittedBoundsKey(null);
  }

  const { restoredViewState } = useDashboardCamera({
    scope,
    mapRef,
    active: overlayActive,
    restore: restoreCamera,
  });
  // Same geography restores. A live bounds change ignores the stored camera
  // until the new hole fit settles.
  const ignoreStoredCamera = !restoreCamera || openingBoundsStale;
  const openingBounds =
    initialBounds !== undefined && (ignoreStoredCamera || restoredViewState === undefined)
      ? initialBounds
      : undefined;
  // Layout-aware only: hide until the hole fit settles. Agnostic keeps the
  // constructor camera (`initialViewState` / `initialBounds`) and stays visible.
  const { hiddenClassName, settled } = useOpeningBoundsFit({
    mapRef,
    bounds: layoutAware ? openingBounds : undefined,
    measuredPadding: measuredMapPadding,
    ready: mapPaddingReady,
    active: overlayActive && layoutAware,
    maxZoom: initialBoundsMaxZoom,
    minZoom: initialBoundsMinZoom,
  });

  if (openingBoundsStale && (!layoutAware || (settled && openingBounds !== undefined))) {
    setFittedBoundsKey(initialBoundsKey);
  }
  const { background, showLabels } = useDashboardBasemap(scope);
  const onHoverHits = useDashboardDeckHover(scope, {
    mapRef,
    active: overlayActive,
  });
  const onClickHits = useDashboardDeckSelection(scope, {
    active: overlayActive,
    enabled: featureSelection,
  });
  const { selection } = useDashboardSelection(scope);
  const persistPaneOpen = persistFeaturePaneOpen ?? featureSelection;
  usePersistFeaturePaneOpen(scope, persistPaneOpen && selection != null);
  const { resolvedTheme } = useTheme();
  const mapChroma = resolveMapChroma(resolvedTheme, background);
  const basemap = resolveBundledStyle(
    defaultBundledDefinition,
    { background, showLabels },
    mapChroma,
  );
  const mapContext: PaweheStageMapContext = {
    mapChroma,
  };

  const cameraInit: ResolveBaseMapInitialViewStateInput =
    restoreCamera && !openingBoundsStale && restoredViewState !== undefined
      ? { initialViewState: restoredViewState }
      : 'initialBounds' in props && props.initialBounds !== undefined
        ? {
            initialBounds: props.initialBounds,
            ...(props.initialBoundsPadding !== undefined
              ? { initialBoundsPadding: props.initialBoundsPadding }
              : {}),
            ...(props.initialBoundsMaxZoom !== undefined
              ? { initialBoundsMaxZoom: props.initialBoundsMaxZoom }
              : {}),
          }
        : {
            initialViewState: 'initialViewState' in props ? props.initialViewState : undefined,
          };

  const attributionEntries = additionalAttributions?.length
    ? [...basemap.attributions, ...additionalAttributions]
    : basemap.attributions;
  const cameraFraming = stageCameraFraming(cameraLayout, holePadding);

  const map = (
    <BaseMap
      mapRef={mapRef}
      mapStyle={basemap.style}
      padding={mapPadding}
      overlay={mapOverlay}
      minZoom={minZoom}
      maxZoom={maxZoom}
      doubleClickZoom={doubleClickZoom}
      {...cameraInit}
    >
      <DeckLayers
        beforeId={basemap.deckBeforeId}
        getCursor={getCursor}
        onHoverHits={onHoverHits}
        onClickHits={featureSelection ? onClickHits : undefined}
      >
        {resolveMapChildren(mapChildren, mapContext)}
      </DeckLayers>
    </BaseMap>
  );

  return (
    <StageDashboard
      position={position}
      presentation={dashboard.presentation}
      activeDrawer={dashboard.activeDrawer}
      drawerOpen={dashboard.drawerOpen}
      animate={dashboard.animate}
      onDrawerChange={dashboard.onDrawerChange}
      stage={<div className={cn('absolute inset-0', hiddenClassName)}>{map}</div>}
      primaryScrollPanel={primaryScrollPanel ?? null}
      groups={groups}
      pinnedItems={pinnedItems}
      drawer={resolveDrawer(drawer, dashboard.activeDrawer)}
      overlayBesideSidebar={
        overlayActive ? (
          <SplitPanel
            className="min-h-0 flex-1"
            animate={dashboard.animate}
            slotViewportRef={slotViewportRef}
            opaque={opaque}
            opaqueHeader={opaqueHeader}
            opaqueOpen={hasOpaquePane && pane.open}
            placement={viewport.placement}
            opaqueWidthPx={pane.widthPx}
            opaqueMinWidthPx={opaqueMinWidthPx}
            opaqueHeightPx={pane.heightPx}
            onOpaqueWidthChange={pane.setWidthPx}
            onOpaqueHeightChange={pane.setHeightPx}
            topLeft={
              topLeft ?? (
                <StageMapControlPanel
                  scope={scope}
                  mapRef={mapRef}
                  paneControls={hasOpaquePane}
                  activeDrawer={dashboard.activeDrawer}
                  drawerOpen={dashboard.drawerOpen}
                  onDrawerChange={dashboard.onDrawerChange}
                  fitBounds={fitBounds}
                  searchPlaces={searchPlaces}
                  {...cameraFraming}
                />
              )
            }
            topRight={topRight}
            bottomLeft={bottomLeft ?? <AttributionOverlay entries={attributionEntries} />}
            bottomRight={bottomRight}
            center={center}
          />
        ) : undefined
      }
    />
  );
}

/**
 * Stage join for spatial dashboards.
 *
 * Composes mukhda `StageDashboard` + `SplitPanel` (`overlayBesideSidebar`) +
 * portolano `BaseMap` with session drawer chrome, bundled basemap resolve, and
 * the two portolano camera cells (`executeCameraCommand` LayoutAware /
 * LayoutAgnostic). Requires a parent `PaweheProvider` (jotai session) and
 * mukhda `ThemeProvider` (UI theme drives map chroma; satellite stays dark).
 * Query comes from the app or Storybook preview. Callers fill slots — not
 * jotai, style JSON, padding, or shell wiring. Omit `primaryScrollPanel` on
 * overlay-only routes.
 *
 * `cameraLayout` (default `layout-aware`) chooses the cell:
 * - `layout-aware` — write the SlotFrame hole to `BaseMap`. Drawer / pane
 *   motion tracks padding so geography stays in the hole. Camera commands
 *   must use `framing: "map-surface"` — `visible-viewport` would double-pad.
 * - `layout-agnostic` — `BaseMap` padding stays 0. Chrome motion does not
 *   move the map. Place search and fit-to-bounds bake the measured hole with
 *   `visible-viewport` (seed estimate until `ready`).
 *
 * Both cells still measure the hole. Only the aware cell writes it to MapLibre.
 *
 * Basemap background and labels come from the scoped session (`StageBasemapControl`).
 * Omit `topLeft` for the default control stack: search, basemap, zoom, optional
 * fit (`fitBounds`), and the drawer chevron. Pane show/hide and edge sit after
 * the chevron when `opaque` or `opaqueHeader` is set.
 * Pass `topLeft` to replace that stack. Omit `bottomLeft` to show resolved
 * attribution (`additionalAttributions` appends after the basemap list);
 * pass `bottomLeft` to replace the bar.
 * Opaque pane open, edge, and size are chrome for this scope — not URL params.
 *
 * One interleaved `DeckLayers` overlay lives with the map. Layer slots register
 * into it. Do not mount a second `DeckLayers` on this canvas. That overlay is
 * the map hover writer — participating slots register via `useDeckHoverSlot`.
 * Pass `featureSelection` to also write a scoped pin from exclusive clicks.
 * The pin is not URL-mirrored. Hover-only routes omit it.
 * `persistFeaturePaneOpen` (default `featureSelection`) remembers pane
 * open/closed across deselect → reselect. Disable it when the opaque pane
 * is not the feature-details card.
 * `opaquePaneDefaults` seeds pane open/size for this scope before the first
 * write so sibling chrome (`StageMapControlPanel`) shares the same fallback.
 *
 * `layout-aware` `initialBounds` jumps into the measured hole after the map
 * mounts when there is no stored view (or `restoreCamera` is false). A stored
 * view restores instead. A live `initialBounds` value change fits again on the
 * same map. The canvas stays hidden until an opening fit settles.
 * `initialBoundsPadding` is not added on top of the hole inset.
 * `layout-agnostic` leaves the constructor camera alone and does not hide.
 * `minZoom` / `maxZoom` lock pinch only.
 * `initialBoundsMinZoom` / `initialBoundsMaxZoom` clamp the live opening fit only.
 *
 * Prefer this over `usePaweheStage` unless you need an escape hatch
 * (custom stage tree, chrome without a map).
 */
export function PaweheStage<T extends string>({
  syncUrl = true,
  sessionParams,
  ...props
}: PaweheStageProps<T>) {
  const params = syncUrl ? [props.drawerParam, ...(sessionParams ?? [])] : [];

  return (
    <RouteSession scope={props.scope} params={params}>
      <PaweheStageView {...props} />
    </RouteSession>
  );
}
