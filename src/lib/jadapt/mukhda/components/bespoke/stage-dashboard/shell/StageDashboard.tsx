import { useCallback, useMemo, useState, type ReactNode } from 'react';

import type { StagePresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import { isScrollPresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import { StageSheetContext } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageSheetContext';
import { StageDrawerSheet } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/StageDrawerSheet';
import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';
import { Sidebar } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/Sidebar';
import { useIsMobile } from '@/lib/mukhda/hooks/shadcn/use-mobile';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { PrimaryScrollPanel } from './PrimaryScrollPanel';

type StageDashboardProps<T extends string> = {
  /** `overlay` keeps the stage full-bleed; `scroll` replaces it with the scroll panel. */
  presentation: StagePresentation;
  stage: ReactNode;
  /** Replaces the stage when `presentation` is `scroll`. */
  primaryScrollPanel: ReactNode;
  drawer: ReactNode;
  /** Rail sections. Each item `value` is the drawer id. */
  groups: readonly NavRailGroup<T>[];
  /** Rail items kept apart from the scrolling groups. */
  pinnedItems?: readonly NavRailItem<T>[];
  activeDrawer: T;
  onDrawerChange: (drawer: T) => void;
  drawerOpen?: boolean;
  /** Arm the drawer width transition. */
  animate?: boolean;
  /**
   * Overlay only — content beside the sidebar (control stack, panes, etc.).
   * Fills the remaining flex row next to rail/drawer.
   */
  overlayBesideSidebar?: ReactNode;
  /** `fixed` sits under the site header; `absolute` fills a positioned parent. */
  position?: 'fixed' | 'absolute';
  className?: string;
};

/**
 * Stage-dashboard compositor. Overlay: full-bleed stage with rail, sliding
 * drawer, and optional `overlayBesideSidebar`. Scroll: flex row of rail-only
 * sidebar and PrimaryScrollPanel. Below the mobile breakpoint the column
 * unmounts. Overlay drawers then open in a sheet from the `SidebarToggle`
 * callers mount in their overlay chrome; scroll drawers show the panel alone,
 * with no sheet or toggle (the site nav switches drawers). Controlled only.
 * Sheet open state stays here so a desktop-open drawer does not cover a
 * narrow viewport.
 */
export function StageDashboard<T extends string>({
  presentation,
  stage,
  primaryScrollPanel,
  drawer,
  groups,
  pinnedItems,
  activeDrawer,
  onDrawerChange,
  drawerOpen = true,
  animate = false,
  overlayBesideSidebar,
  position = 'fixed',
  className,
}: StageDashboardProps<T>) {
  const isFixed = position === 'fixed';
  const mobile = useIsMobile();
  const [sheetOpen, setSheetOpen] = useState(false);
  const toggleSheet = useCallback(() => {
    setSheetOpen((open) => !open);
  }, []);
  const sheetContext = useMemo(
    () => ({ mobile, open: sheetOpen, toggle: toggleSheet }),
    [mobile, sheetOpen, toggleSheet],
  );
  const layerClass = isFixed ? 'fixed inset-x-0 bottom-0' : 'absolute inset-0';
  const layerStyle = isFixed ? ({ top: 'var(--muk-header-height)' } as const) : undefined;
  const scroll = isScrollPresentation(presentation);

  const sidebarProps = {
    drawer,
    groups,
    pinnedItems,
    activeDrawer,
    onDrawerChange,
    drawerOpen,
    animate,
  };

  const sheet =
    mobile && !scroll ? (
      <StageDrawerSheet open={sheetOpen} onOpenChange={setSheetOpen} drawer={drawer} />
    ) : null;

  if (scroll) {
    return (
      <StageSheetContext.Provider value={sheetContext}>
        <div className={className}>
          <div className={layerClass} style={layerStyle}>
            <div className="pointer-events-auto flex h-full min-h-0 flex-row">
              {mobile ? null : (
                <Sidebar {...sidebarProps} layout="flow" drawerPanelVisible={false} />
              )}
              <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <PrimaryScrollPanel>{primaryScrollPanel}</PrimaryScrollPanel>
              </div>
            </div>
          </div>
        </div>
      </StageSheetContext.Provider>
    );
  }

  return (
    <StageSheetContext.Provider value={sheetContext}>
      <div className={className}>
        <div className={layerClass} style={layerStyle}>
          {stage}
        </div>
        <div className={cn('pointer-events-none flex min-h-0', layerClass)} style={layerStyle}>
          {mobile ? null : <Sidebar {...sidebarProps} layout="flow" drawerPanelVisible />}
          {overlayBesideSidebar != null ? (
            <div className="relative flex min-h-0 min-w-0 flex-1">{overlayBesideSidebar}</div>
          ) : null}
        </div>
        {sheet}
      </div>
    </StageSheetContext.Provider>
  );
}
