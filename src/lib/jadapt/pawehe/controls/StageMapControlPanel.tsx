import { toggleOverlayDrawer } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/drawerRailActions';
import { DashboardMapControlPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/DashboardMapControlPanel';
import { SidebarToggle } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/SidebarToggle';
import { StageBasemapControl } from '@/lib/pawehe/controls/StageBasemapControl';
import type { StageCameraFramingProps } from '@/lib/pawehe/controls/stageCameraFraming';
import {
  StageFitBoundsControl,
  type StageFitBoundsTarget,
} from '@/lib/pawehe/controls/StageFitBoundsControl';
import { StagePlaceSearchControl } from '@/lib/pawehe/controls/StagePlaceSearchControl';
import { StageZoomInControl, StageZoomOutControl } from '@/lib/pawehe/controls/StageZoomControls';
import type { PlaceSearchFn } from '@/lib/pawehe/geocode/searchPlaces';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { useOpaquePaneChrome } from '@/lib/pawehe/session/useOpaquePaneChrome';
import { useStageViewportChrome } from '@/lib/pawehe/stage/stageViewportChrome';
import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

type StageMapControlPanelProps<T extends string> = {
  /** Same scope as the `PaweheStage` that reads this session. */
  scope: RouteSessionScope;
  mapRef: BaseMapRef;
  /**
   * Include the show/hide and edge pair after the chevron.
   * Omit them when the stage has no opaque pane.
   */
  paneControls?: boolean;
  /** Drawer the chevron collapses. Re-selecting it toggles the drawer. */
  activeDrawer: T;
  drawerOpen: boolean;
  onDrawerChange: (drawer: T) => void;
  /**
   * When set, mounts fit-to-bounds after zoom-out using the same framing as
   * place search. Omit when the route has no home geography.
   */
  fitBounds?: StageFitBoundsTarget;
  /**
   * Injected place search for the leading control. Pass `searchPlaces` or a
   * product proxy / mock — omitted when the stack should hide place search.
   */
  searchPlaces?: PlaceSearchFn;
} & StageCameraFramingProps;

/**
 * Default overlay control stack: place search, basemap, zoom, optional fit,
 * and the drawer chevron. Optional pane chrome (`paneControls`) sits after the
 * chevron so those two buttons can appear without moving the always-on stack.
 *
 * Pane buttons read `useOpaquePaneChrome` for this scope. The chevron uses
 * the drawer passed in. Requires a parent `PaweheProvider`.
 * `PaweheStage` mounts this when `topLeft` is omitted and passes
 * `StageCameraFramingProps` for the active camera cell. Zoom stays
 * `map-surface`. Fit reuses the same framing as place search.
 */
export function StageMapControlPanel<T extends string>({
  scope,
  mapRef,
  paneControls = true,
  activeDrawer,
  drawerOpen,
  onDrawerChange,
  fitBounds,
  searchPlaces,
  ...cameraFraming
}: StageMapControlPanelProps<T>) {
  const pane = useOpaquePaneChrome(scope);
  const { placement, sheet } = useStageViewportChrome(pane.placement);

  return (
    <DashboardMapControlPanel
      leadingControls={
        searchPlaces ? (
          <StagePlaceSearchControl mapRef={mapRef} search={searchPlaces} {...cameraFraming} />
        ) : undefined
      }
      baseMapControl={<StageBasemapControl scope={scope} />}
      zoomInControl={<StageZoomInControl mapRef={mapRef} />}
      zoomOutControl={<StageZoomOutControl mapRef={mapRef} />}
      fitBoundsControl={
        fitBounds ? (
          <StageFitBoundsControl mapRef={mapRef} {...fitBounds} {...cameraFraming} />
        ) : undefined
      }
      sidebarToggle={
        <SidebarToggle
          drawerOpen={drawerOpen}
          onClick={() => toggleOverlayDrawer(activeDrawer, onDrawerChange)}
        />
      }
      panelToggles={
        paneControls
          ? {
              panelOpen: pane.open,
              placement,
              onVisibilityToggle: pane.toggleOpen,
              onPlacementToggle: sheet ? undefined : pane.togglePlacement,
            }
          : undefined
      }
    />
  );
}
