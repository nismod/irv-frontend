import { CountBadge } from '@/lib/mukhda/components/bespoke/badge/CountBadge';
import {
  foregroundPanelTabLabelClassName,
  getForegroundPanelTabsListClassName,
  getForegroundPanelTabsTriggerClassName,
  type TabbedForegroundPanelTabLayout,
} from '@/lib/mukhda/components/bespoke/foreground-panel/foregroundPanelStyles';
import type { TabItem } from '@/lib/mukhda/components/bespoke/foreground-panel/foregroundPanelTabItem';
import { Tabs, TabsList, TabsTrigger } from '@/lib/mukhda/components/shadcn/tabs';

type ForegroundPanelTabListProps<T extends string> = {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  tabLayout: TabbedForegroundPanelTabLayout;
};

/** Foreground-panel tab strip. Unselected tabs use the track background; the selected tab uses the inset fill. */
export function ForegroundPanelTabList<T extends string>({
  items,
  value,
  onChange,
  tabLayout,
}: ForegroundPanelTabListProps<T>) {
  const enabledItems = items.filter((item) => !item.disabled);
  const fallbackValue = enabledItems[0]?.value;
  const activeValue = items.some((item) => item.value === value && !item.disabled)
    ? value
    : fallbackValue;

  return (
    <Tabs
      value={activeValue}
      onValueChange={(next) => {
        if (next != null) {
          onChange(next as T);
        }
      }}
      className="gap-0"
    >
      <TabsList variant="line" className={getForegroundPanelTabsListClassName(tabLayout)}>
        {items.map((item) => (
          <TabsTrigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={getForegroundPanelTabsTriggerClassName(tabLayout)}
          >
            <span className={foregroundPanelTabLabelClassName}>
              {item.label}
              {item.badgeCount != null && item.badgeCount > 0 ? (
                <CountBadge
                  size="tab"
                  variant={item.badgeVariant ?? 'default'}
                  value={item.badgeCount}
                />
              ) : null}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
