import type { ReactNode } from 'react';

import {
  foregroundPanelInsetClassName,
  foregroundPanelInsetStyle,
  tabbedForegroundPanelShellClassName,
  type TabbedForegroundPanelTabLayout,
} from '@/lib/mukhda/components/bespoke/foreground-panel/foregroundPanelStyles';
import type { TabItem } from '@/lib/mukhda/components/bespoke/foreground-panel/foregroundPanelTabItem';
import { ForegroundPanelTabList } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanelTabList';

export type { TabbedForegroundPanelTabLayout, TabItem };

type TabbedForegroundPanelProps<T extends string> = {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  children?: ReactNode;
  /** Equal-width columns, or intrinsic-width tabs aligned start/end. */
  tabLayout?: TabbedForegroundPanelTabLayout;
};

/**
 * Foreground panel with tabs. Unselected tabs use the track background, which
 * defaults to transparent. The selected tab fill matches the inset body.
 * Inset is not a scroller.
 */
export function TabbedForegroundPanel<T extends string>({
  items,
  value,
  onChange,
  children,
  tabLayout = 'stretch',
}: TabbedForegroundPanelProps<T>) {
  return (
    <div className={tabbedForegroundPanelShellClassName}>
      <ForegroundPanelTabList
        items={items}
        value={value}
        onChange={onChange}
        tabLayout={tabLayout}
      />
      {children != null ? (
        <div className={foregroundPanelInsetClassName} style={foregroundPanelInsetStyle}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
