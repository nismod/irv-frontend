import { useRef, useState, type CSSProperties, type ReactNode } from 'react';

import { StoryOpaquePaneBody } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/splitPanelStoryFixtures';
import { StagePresentationLanding } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/StagePresentationLanding';
import { StageStoryDrawerSlot } from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryDrawerSlot';
import {
  StageStoryStage,
  stageStoryStageHeight,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryFixtures';
import {
  storyDrawerOptions,
  storyPinnedRailItems,
  storyRailGroups,
  storyScrollDrawers,
  type StoryDrawer,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shared/storybook/stageStoryRailConfig';
import { OpaquePaneHeader } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/opaque/OpaquePaneHeader';
import { mukStageCssVars } from '@/lib/mukhda/styles/stageDimensions';
import { createDrawerSessionParamDef } from '@/lib/pawehe/session/drawerParam';
import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';
import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import { seedOpaquePaneChrome } from '@/lib/pawehe/session/useOpaquePaneChrome';
import {
  PaweheStage,
  type PaweheCameraLayout,
  type PaweheStageProps,
} from '@/lib/pawehe/stage/PaweheStage';
import { PaweheStoryMapRefProvider } from '@/lib/pawehe/stage/storybook/paweheStoryMapRef';
import type { NullableMapRef } from '@/lib/portolano/shared/mapRefTypes';

/** Narrower than product chrome so docs iframes still show a map hole. */
const STORY_SIDEBAR_WIDTH = '20rem';
const STORY_OPAQUE_WIDTH_PX = 200;

const storyChromeStyle = {
  [mukStageCssVars.sidebarWidth]: STORY_SIDEBAR_WIDTH,
} as CSSProperties;

const drawerParam = createDrawerSessionParamDef<StoryDrawer>('layers', storyDrawerOptions);

const DEFAULT_VIEW = { longitude: -2, latitude: 54, zoom: 5 } as const;

export type PaweheStageStoryHostProps = {
  scope: RouteSessionScope;
  /** When false, the stage has no opaque pane — default stack omits pane buttons. */
  hasOpaquePane?: boolean;
  initialDrawerOpen?: boolean;
  /** West, south, east, north. When set, the map fits these bounds instead of the default view. */
  initialBounds?: readonly [number, number, number, number];
  /**
   * Replaces the default control stack. Omit to mount `StageMapControlPanel`.
   * Camera-backed controls should read the map via `usePaweheStoryMapRef`.
   */
  topLeft?: ReactNode;
  /** Portolano camera cell. Default `layout-aware`. */
  cameraLayout?: PaweheCameraLayout;
  /** Extra credit links after the resolved basemap list. */
  additionalAttributions?: PaweheStageProps<StoryDrawer>['additionalAttributions'];
  /** When set, the default stack mounts fit-to-bounds after zoom-out. */
  fitBounds?: PaweheStageProps<StoryDrawer>['fitBounds'];
};

/**
 * Storybook-only stage host. Not a product mount — routes use `PaweheStage`.
 *
 * Owns the session store, provider, and default rail/drawer fixtures.
 * Drawer and opaque pane are narrower than product chrome so a docs iframe
 * still leaves a map hole (and the control stack).
 * Omit `topLeft` for the default control stack.
 */
export function PaweheStageStoryHost({
  scope,
  hasOpaquePane = true,
  initialDrawerOpen = false,
  initialBounds,
  topLeft,
  cameraLayout,
  additionalAttributions,
  fitBounds,
}: PaweheStageStoryHostProps) {
  const mapRef = useRef<NullableMapRef>(null);
  const [store] = useState(() => {
    const next = createPaweheStore();
    if (hasOpaquePane) {
      seedOpaquePaneChrome(next, scope, { widthPx: STORY_OPAQUE_WIDTH_PX });
    }
    return next;
  });

  const shared = {
    syncUrl: false as const,
    scope,
    drawerParam,
    scrollDrawers: storyScrollDrawers,
    mapRef,
    initialDrawerOpen,
    position: 'absolute' as const,
    primaryScrollPanel: <StagePresentationLanding />,
    groups: storyRailGroups,
    pinnedItems: storyPinnedRailItems,
    drawer: ({ activeDrawer }: { activeDrawer: StoryDrawer }) => (
      <StageStoryDrawerSlot activeDrawer={activeDrawer} />
    ),
    topLeft,
    cameraLayout,
    additionalAttributions,
    fitBounds,
    ...(hasOpaquePane
      ? {
          opaqueHeader: <OpaquePaneHeader title="Selected layer" subtitle="Region" />,
          opaque: <StoryOpaquePaneBody title={null} />,
        }
      : {}),
  };

  const stage = initialBounds ? (
    <PaweheStage {...shared} initialBounds={[...initialBounds]} />
  ) : (
    <PaweheStage {...shared} initialViewState={DEFAULT_VIEW} />
  );

  return (
    <PaweheProvider store={store}>
      <PaweheStoryMapRefProvider mapRef={mapRef}>
        <div
          className="overflow-hidden"
          style={{
            ...storyChromeStyle,
            height: stageStoryStageHeight,
            minHeight: stageStoryStageHeight,
          }}
        >
          <StageStoryStage variant="plain">{stage}</StageStoryStage>
        </div>
      </PaweheStoryMapRefProvider>
    </PaweheProvider>
  );
}
