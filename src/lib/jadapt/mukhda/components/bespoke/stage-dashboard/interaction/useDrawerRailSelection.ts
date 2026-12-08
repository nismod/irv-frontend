import { useCallback, useState } from 'react';

import { toggleOverlayDrawer } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/drawerRailActions';
import { resolveDrawerRailSelect } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/resolveDrawerRailSelect';
import { useDrawerChromeTransition } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerChromeTransition';
import {
  presentationForDrawer,
  type StagePresentation,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';

type UseDrawerRailSelectionOptions<T extends string> = {
  initialDrawer: T;
  initialDrawerOpen?: boolean;
  scrollDrawers: ReadonlySet<T>;
};

type UseDrawerRailSelectionResult<T extends string> = {
  activeDrawer: T;
  drawerOpen: boolean;
  animate: boolean;
  /** Rail / sheet selection — runs presentation rules and arms chrome transition. */
  onDrawerChange: (drawer: T) => void;
  /**
   * Overlay expand/collapse for control-stack toggles — same policy as
   * re-selecting the active rail item (`toggleOverlayDrawer`).
   */
  toggleDrawer: () => void;
  presentation: StagePresentation;
};

/**
 * Local drawer chrome for stories and one-off demos: active drawer, open
 * state, presentation, rail handler, and short-lived `animate` flag.
 * User-driven open/close must go through `onDrawerChange` or `toggleDrawer`
 * so width/slide transitions arm; raw open flips skip chrome animation.
 * App routes typically own this state themselves. Do not import from
 * presentational components.
 */
export function useDrawerRailSelection<T extends string>({
  initialDrawer,
  initialDrawerOpen = true,
  scrollDrawers,
}: UseDrawerRailSelectionOptions<T>): UseDrawerRailSelectionResult<T> {
  const [activeDrawer, setActiveDrawer] = useState(initialDrawer);
  const [drawerOpen, setDrawerOpen] = useState(initialDrawerOpen);
  const { animate, armTransition } = useDrawerChromeTransition();

  const presentationFor = useCallback(
    (drawer: T) => presentationForDrawer(drawer, scrollDrawers),
    [scrollDrawers],
  );

  const presentation = presentationFor(activeDrawer);

  const onDrawerChange = useCallback(
    (nextDrawer: T) => {
      const resolved = resolveDrawerRailSelect({
        activeDrawer,
        nextDrawer,
        drawerOpen,
        presentationFor,
      });

      setActiveDrawer(resolved.drawer);

      if (resolved.deferTransition) {
        setDrawerOpen(false);
        requestAnimationFrame(() => {
          armTransition();
          setDrawerOpen(true);
        });
        return;
      }

      if (resolved.armTransition) {
        armTransition();
      }

      setDrawerOpen(resolved.drawerOpen);
    },
    [activeDrawer, armTransition, drawerOpen, presentationFor],
  );

  const toggleDrawer = useCallback(() => {
    toggleOverlayDrawer(activeDrawer, onDrawerChange);
  }, [activeDrawer, onDrawerChange]);

  return {
    activeDrawer,
    drawerOpen,
    animate,
    onDrawerChange,
    toggleDrawer,
    presentation,
  };
}
