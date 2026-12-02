import { useCallback, useMemo, useState, type ReactNode, type Ref } from 'react';

import type { StagePresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import { isScrollPresentation } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePresentation';
import { StageSheetContext } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageSheetContext';
import { StageDrawerSheet } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/StageDrawerSheet';
import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';
import { Sidebar } from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/Sidebar';
import { SplitPanel } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/SplitPanel';
import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';
import { SidebarToggle } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/SidebarToggle';
import type { SlotFrameSlots } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/SlotFrame';
import { TooltipProvider } from '@/lib/mukhda/components/shadcn/tooltip';
import { useIsMobile } from '@/lib/mukhda/hooks/shadcn/use-mobile';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { PrimaryScrollPanel } from './PrimaryScrollPanel';

type StageDashboardProps<T extends string> = SlotFrameSlots & {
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
  /** Opaque pane body. */
  opaque?: ReactNode;
  /** Title block above the pane scroll. Mounts the pane when `opaque` is omitted. */
  opaqueHeader?: ReactNode;
  opaqueOpen?: boolean;
  /** Which edge hosts the opaque pane. */
  placement?: SplitPanelPlacement;
  opaqueWidthPx?: number;
  /** Drag floor for the right-edge pane. Default is the catalogue 490. */
  opaqueMinWidthPx?: number;
  onOpaqueWidthChange?: (widthPx: number) => void;
  opaqueHeightPx?: number;
  onOpaqueHeightChange?: (heightPx: number) => void;
  /** Overlay only — SlotFrame hole for layout / padding measure. */
  slotViewportRef?: Ref<HTMLDivElement | null>;
  /** `fixed` sits under the site header; `absolute` fills a positioned parent. */
  position?: 'fixed' | 'absolute';
  className?: string;
};

/**
 * Stage-dashboard compositor. Overlay presentation: full-bleed stage with rail,
 * sliding drawer overlay, and split-panel beside the sidebar. Scroll presentation:
 * flex row of rail-only sidebar and PrimaryScrollPanel. Below the mobile
 * breakpoint the column unmounts and the same drawer opens in a sheet.
 * Overlay callers mount SidebarToggle in topLeft; scroll injects one.
 * Controlled only. Sheet open state stays here so a desktop-open drawer does
 * not cover a narrow viewport.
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
  position = 'fixed',
  className,
  ...splitPanelProps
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

  const sheet = mobile ? (
    <StageDrawerSheet
      open={sheetOpen}
      onOpenChange={setSheetOpen}
      groups={groups}
      pinnedItems={pinnedItems}
      activeDrawer={activeDrawer}
      onDrawerChange={onDrawerChange}
      drawer={scroll ? undefined : drawer}
    />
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
                {mobile ? (
                  <div className="pointer-events-auto shrink-0 p-(--muk-padding-compact)">
                    <TooltipProvider>
                      <SidebarToggle drawerOpen={false} />
                    </TooltipProvider>
                  </div>
                ) : null}
                <PrimaryScrollPanel>{primaryScrollPanel}</PrimaryScrollPanel>
              </div>
            </div>
          </div>
          {sheet}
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
          <SplitPanel className="min-h-0 flex-1" animate={animate} {...splitPanelProps} />
        </div>
        {sheet}
      </div>
    </StageSheetContext.Provider>
  );
}
