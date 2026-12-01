import { atom, useAtom } from 'jotai';
import { useCallback } from 'react';

import { resolveDrawerRailSelect } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/resolveDrawerRailSelect';
import { useDrawerChromeTransition } from '@/lib/mukhda/components/bespoke/stage-dashboard/interaction/useDrawerChromeTransition';
import {
  presentationForDrawer,
  type StagePresentation,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import {
  useRouteSessionParam,
  type RouteSessionScope,
} from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { RouteSessionParamDef } from '@/lib/pawehe/session/routeSessionParamSyncLogic';

type UseRouteDrawerChromeOptions<T extends string> = {
  scope: RouteSessionScope;
  /** Drawer session param def from `createDrawerSessionParamDef`. */
  drawerParam: RouteSessionParamDef<T>;
  scrollDrawers: ReadonlySet<T>;
  initialDrawerOpen?: boolean;
};

type UseRouteDrawerChromeResult<T extends string> = {
  activeDrawer: T;
  drawerOpen: boolean;
  setDrawerOpen: (next: boolean | ((previous: boolean) => boolean)) => void;
  animate: boolean;
  onDrawerChange: (drawer: T) => void;
  presentation: StagePresentation;
};

/** Drawer-open chrome only — not URL-synced; keyed by route scope. */
const drawerOpenAtom = atom<Record<string, boolean>>({});

/**
 * Session-backed drawer chrome for mukhda `StageDashboard`.
 *
 * Prefer `PaweheStage` for product routes. This hook is the chrome-only
 * escape hatch when you are not using `PaweheStage`.
 *
 * Active drawer is a jotai session param (URL-synced when `RouteSession` mounts
 * with a drawer def); open/animate stay chrome-only. Rail click rules reuse
 * mukhda `resolveDrawerRailSelect`.
 */
export function useRouteDrawerChrome<T extends string>({
  scope,
  drawerParam,
  scrollDrawers,
  initialDrawerOpen = true,
}: UseRouteDrawerChromeOptions<T>): UseRouteDrawerChromeResult<T> {
  const [activeDrawer, setActiveDrawer] = useRouteSessionParam(scope, drawerParam);
  const [openState, setOpenState] = useAtom(drawerOpenAtom);
  const drawerOpen = openState[scope] ?? initialDrawerOpen;
  const { animate, armTransition } = useDrawerChromeTransition();

  const setDrawerOpen = useCallback(
    (next: boolean | ((previous: boolean) => boolean)) => {
      setOpenState((current) => {
        const previous = current[scope] ?? initialDrawerOpen;
        const resolved =
          typeof next === 'function' ? (next as (previous: boolean) => boolean)(previous) : next;
        return { ...current, [scope]: resolved };
      });
    },
    [initialDrawerOpen, scope, setOpenState],
  );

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
    [activeDrawer, armTransition, drawerOpen, presentationFor, setActiveDrawer, setDrawerOpen],
  );

  return {
    activeDrawer,
    drawerOpen,
    setDrawerOpen,
    animate,
    onDrawerChange,
    presentation,
  };
}
