import type { StagePresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';

export type ResolveDrawerRailSelectInput<T extends string> = {
  activeDrawer: T;
  nextDrawer: T;
  drawerOpen: boolean;
  presentationFor: (drawer: T) => StagePresentation;
};

export type ResolveDrawerRailSelectResult<T extends string> = {
  drawer: T;
  drawerOpen: boolean;
  /** Arm sidebar drawer width/slide transition for this change. */
  armTransition: boolean;
  /**
   * Defer arming one frame so a remounted drawer panel paints closed before opening.
   * Scroll → sidebar when panel was user-collapsed only.
   */
  deferTransition: boolean;
};

function resolveDrawerChromeTransition(
  activePresentation: StagePresentation,
  nextPresentation: StagePresentation,
  drawerOpen: boolean,
  resolvedDrawerOpen: boolean,
): Pick<ResolveDrawerRailSelectResult<string>, 'armTransition' | 'deferTransition'> {
  if (drawerOpen === resolvedDrawerOpen) {
    return { armTransition: false, deferTransition: false };
  }

  if (nextPresentation === 'scroll') {
    return { armTransition: false, deferTransition: false };
  }

  const deferTransition =
    activePresentation === 'scroll' &&
    nextPresentation === 'overlay' &&
    !drawerOpen &&
    resolvedDrawerOpen;

  return { armTransition: true, deferTransition };
}

/**
 * Pure nav-rail selection with scroll vs overlay presentation rules.
 * Overlay drawer: different item keeps panel open; same item toggles open/closed.
 * Scroll drawer: open state persists while the panel is unmounted; re-select does not toggle.
 */
export function resolveDrawerRailSelect<T extends string>({
  activeDrawer,
  nextDrawer,
  drawerOpen,
  presentationFor,
}: ResolveDrawerRailSelectInput<T>): ResolveDrawerRailSelectResult<T> {
  const activePresentation = presentationFor(activeDrawer);
  const nextPresentation = presentationFor(nextDrawer);

  if (nextDrawer !== activeDrawer) {
    const resolvedDrawerOpen = nextPresentation === 'overlay' ? true : drawerOpen;
    const transition = resolveDrawerChromeTransition(
      activePresentation,
      nextPresentation,
      drawerOpen,
      resolvedDrawerOpen,
    );

    return {
      drawer: nextDrawer,
      drawerOpen: resolvedDrawerOpen,
      ...transition,
    };
  }

  if (activePresentation === 'scroll') {
    return {
      drawer: activeDrawer,
      drawerOpen,
      armTransition: false,
      deferTransition: false,
    };
  }

  const resolvedDrawerOpen = !drawerOpen;
  const transition = resolveDrawerChromeTransition(
    activePresentation,
    'overlay',
    drawerOpen,
    resolvedDrawerOpen,
  );

  return {
    drawer: activeDrawer,
    drawerOpen: resolvedDrawerOpen,
    ...transition,
  };
}
