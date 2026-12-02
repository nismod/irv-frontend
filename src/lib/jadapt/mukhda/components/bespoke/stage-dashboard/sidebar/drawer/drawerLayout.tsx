import type { CSSProperties, ReactNode } from 'react';

import {
  NavRail,
  type NavRailGroup,
  type NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';
import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import {
  mukStageCssVars,
  stageDrawerSlideTransitionClass,
  stageWidthTransitionClass,
} from '@/lib/mukhda/styles/stageDimensions';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

const RAIL_ABSOLUTE_CLASS = 'absolute inset-y-0 left-0 z-10 h-full w-(--muk-stage-rail-width) flex';

type DrawerSlideLayoutProps<T extends string> = {
  drawer: ReactNode;
  groups: readonly NavRailGroup<T>[];
  pinnedItems?: readonly NavRailItem<T>[];
  activeDrawer: T;
  onDrawerChange: (drawer: T) => void;
  drawerPanelVisible: boolean;
  drawerOpen: boolean;
  animate: boolean;
};

/** Sliding drawer panel beside the rail. Owns the drawer ScrollArea. Internal to Sidebar. */
export function DrawerSlideLayout<T extends string>({
  drawer,
  groups,
  pinnedItems,
  activeDrawer,
  onDrawerChange,
  drawerPanelVisible,
  drawerOpen,
  animate,
}: DrawerSlideLayoutProps<T>) {
  const rail = (
    <NavRail
      groups={groups}
      pinnedItems={pinnedItems}
      value={activeDrawer}
      onChange={onDrawerChange}
      className={RAIL_ABSOLUTE_CLASS}
    />
  );

  if (!drawerPanelVisible) {
    return <div className="relative h-full min-h-0 w-full overflow-hidden">{rail}</div>;
  }

  return (
    <div className="relative h-full min-h-0 w-full overflow-hidden">
      <div
        aria-hidden={!drawerOpen}
        className={cn(
          'absolute inset-y-0 left-0 z-0 flex flex-col bg-(--muk-stage-drawer-surface-bg) pl-(--muk-stage-rail-width)',
          animate && stageDrawerSlideTransitionClass,
          !drawerOpen &&
            'pointer-events-none -translate-x-[calc(100%-var(--muk-stage-rail-width))]',
        )}
        style={
          {
            width: `var(${mukStageCssVars.sidebarWidth})`,
            ...(animate ? {} : { transition: 'none' }),
          } satisfies CSSProperties
        }
      >
        <ScrollArea className="min-h-0 flex-1">{drawer}</ScrollArea>
      </div>
      {rail}
    </div>
  );
}

export type SidebarLayout = 'overlay' | 'flow';

type SidebarColumnShellProps = {
  children: ReactNode;
  expanded: boolean;
  animate: boolean;
  layout: SidebarLayout;
  className?: string;
};

/** Width-animated sidebar column. Internal to Sidebar. */
export function SidebarColumnShell({
  children,
  expanded,
  animate,
  layout,
  className,
}: SidebarColumnShellProps) {
  const shellWidth = expanded
    ? `var(${mukStageCssVars.sidebarWidth})`
    : `var(${mukStageCssVars.railWidth})`;
  const shellStyle = {
    width: shellWidth,
    ...(animate ? {} : { transition: 'none' }),
  } satisfies CSSProperties;

  return (
    <div
      className={cn(
        'pointer-events-auto z-10 flex min-h-0 flex-col overflow-hidden bg-(--muk-stage-drawer-surface-bg)',
        // Hairline belongs on the open drawer, not a rail-only column.
        expanded && 'border-r border-border',
        layout === 'overlay' ? 'absolute inset-y-0 left-0' : 'relative h-full shrink-0',
        animate && stageWidthTransitionClass,
        className,
      )}
      style={shellStyle}
    >
      <div className="flex size-full min-h-0 flex-col overflow-hidden">{children}</div>
    </div>
  );
}
