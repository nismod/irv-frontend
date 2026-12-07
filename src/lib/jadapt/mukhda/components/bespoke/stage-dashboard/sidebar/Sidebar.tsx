import type { ReactNode } from 'react';

import {
  DrawerSlideLayout,
  SidebarColumnShell,
  type SidebarLayout,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/drawer/drawerLayout';
import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';

export type SidebarProps<T extends string> = {
  /** Drawer panel content — compose DrawerHeader with DrawerPanel, TabbedForegroundPanel, or custom slots. */
  drawer: ReactNode;
  /** Rail sections. Each item `value` is the drawer id. */
  groups: readonly NavRailGroup<T>[];
  /** Rail items kept apart from the scrolling groups. */
  pinnedItems?: readonly NavRailItem<T>[];
  activeDrawer: T;
  onDrawerChange: (drawer: T) => void;
  /** When false, only the rail column renders — StageDashboard scroll mode (`layout="flow"`). For rail UI alone, use NavRail. */
  drawerPanelVisible?: boolean;
  /** Drawer panel open beside rail (desktop slide). Ignored when drawerPanelVisible is false. */
  drawerOpen?: boolean;
  /** Width/slide transition armed for user-driven open/close. */
  animate?: boolean;
  /** overlay = absolute column over canvas; flow = shrink-0 column beside scroll panel. */
  layout?: SidebarLayout;
  className?: string;
};

/**
 * Nav rail plus optional sliding drawer column.
 * StageDashboard unmounts this below the mobile breakpoint and uses a sheet instead.
 * Scroll presentation: `drawerPanelVisible={false}` and `layout="flow"` — rail-only
 * shell beside scroll content.
 * StageDashboard sets both; routes normally compose StageDashboard, not Sidebar directly.
 */
export function Sidebar<T extends string>({
  drawer,
  groups,
  pinnedItems,
  activeDrawer,
  onDrawerChange,
  drawerPanelVisible = true,
  drawerOpen = true,
  animate = false,
  layout = 'overlay',
  className,
}: SidebarProps<T>) {
  const sidebarExpanded = drawerPanelVisible && drawerOpen;

  return (
    <SidebarColumnShell
      expanded={sidebarExpanded}
      animate={animate}
      layout={layout}
      className={className}
    >
      <DrawerSlideLayout
        drawer={drawer}
        groups={groups}
        pinnedItems={pinnedItems}
        activeDrawer={activeDrawer}
        onDrawerChange={onDrawerChange}
        drawerPanelVisible={drawerPanelVisible}
        drawerOpen={drawerOpen}
        animate={animate}
      />
    </SidebarColumnShell>
  );
}
