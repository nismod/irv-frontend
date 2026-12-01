import type {
  SelectOption,
  SelectOptionGroup,
} from '@/lib/mukhda/components/bespoke/select/selectOption';
import type {
  NavRailGroup,
  NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';

/** Rail groups as select options. Empty groups are omitted. Pinned items append as a final unlabeled group. */
export function railSelectGroups<T extends string>(
  groups: readonly NavRailGroup<T>[],
  pinnedItems?: readonly NavRailItem<T>[],
): SelectOptionGroup<T>[] {
  const selectGroups: SelectOptionGroup<T>[] = groups
    .filter((group) => group.items.length > 0)
    .map((group) => selectGroup(group.items, group.label));

  if (pinnedItems && pinnedItems.length > 0) {
    selectGroups.push(selectGroup(pinnedItems));
  }

  return selectGroups;
}

/**
 * Rail destinations for a sheet with no drawer panel.
 * Drops the active item and empty groups so the first remaining group has no leading separator.
 * Pinned items that are not active append as a final unlabeled group.
 */
export function railDestinationGroups<T extends string>(
  groups: readonly NavRailGroup<T>[],
  pinnedItems: readonly NavRailItem<T>[] | undefined,
  active: T,
): NavRailGroup<T>[] {
  const destinationGroups: NavRailGroup<T>[] = groups
    .map((group) => destinationGroup(withoutActive(group.items, active), group.label))
    .filter((group) => group.items.length > 0);

  const pinned = withoutActive(pinnedItems ?? [], active);
  if (pinned.length > 0) {
    destinationGroups.push(destinationGroup(pinned));
  }

  return destinationGroups;
}

function selectGroup<T extends string>(
  items: readonly NavRailItem<T>[],
  label?: string,
): SelectOptionGroup<T> {
  const options: SelectOption<T>[] = items.map((item) => ({
    value: item.value,
    label: item.label,
  }));
  return label ? { label, options } : { options };
}

function destinationGroup<T extends string>(
  items: readonly NavRailItem<T>[],
  label?: string,
): NavRailGroup<T> {
  return label ? { label, items } : { items };
}

function withoutActive<T extends string>(
  items: readonly NavRailItem<T>[],
  active: T,
): NavRailItem<T>[] {
  return items.filter((item) => item.value !== active);
}
