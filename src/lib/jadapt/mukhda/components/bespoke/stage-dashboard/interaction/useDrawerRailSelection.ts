import { useCallback, useState, type Dispatch, type SetStateAction } from 'react';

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
  setActiveDrawer: Dispatch<SetStateAction<T>>;
  drawerOpen: boolean;
  setDrawerOpen: Dispatch<SetStateAction<boolean>>;
  animate: boolean;
  onDrawerChange: (drawer: T) => void;
  presentation: StagePresentation;
};

/**
 * Local drawer chrome — drawer key, open state, presentation, rail handler, animate flag.
 * For stories and one-off demos. A dashboard session owns this state in product routes.
 * Do not import from presentational components.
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

  return {
    activeDrawer,
    setActiveDrawer,
    drawerOpen,
    setDrawerOpen,
    animate,
    onDrawerChange,
    presentation,
  };
}
