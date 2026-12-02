import { Fragment, useEffect, useRef, type ReactNode, type Ref } from 'react';

import { CountBadge } from '@/lib/mukhda/components/bespoke/badge/CountBadge';
import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import { Separator } from '@/lib/mukhda/components/shadcn/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/lib/mukhda/components/shadcn/tooltip';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/** One selectable destination on the nav rail (`value` matches the drawer key). */
export type NavRailItem<T extends string = string> = {
  value: T;
  label: string;
  /** Hover/focus label; defaults to `label`. */
  tooltipLabel?: string;
  icon: ReactNode;
  /**
   * Corner count badge. Shown only when greater than zero. Meaning is
   * caller-defined — pass `badgeAriaLabel` for the accessible description.
   */
  badgeCount?: number;
  /** Appended to `aria-label` when `badgeCount` is visible, e.g. `2 selected`. */
  badgeAriaLabel?: string;
};

/** Visual grouping for rail items; a separator renders before each group after the first. */
export type NavRailGroup<T extends string = string> = {
  label?: string;
  items: readonly NavRailItem<T>[];
};

type NavRailButtonProps<T extends string> = {
  item: NavRailItem<T>;
  isActive: boolean;
  onClick: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
};

function NavRailGroupSeparator() {
  return (
    <div className="box-border w-full shrink-0 px-2 py-2">
      <Separator className="h-px w-full max-w-full bg-(--muk-stage-rail-separator)" />
    </div>
  );
}

/** Accessible name for a rail or sheet destination, including an optional badge. */
export function navRailItemAriaLabel(item: NavRailItem<string>): string {
  const tooltipLabel = item.tooltipLabel ?? item.label;
  if (item.badgeCount != null && item.badgeCount > 0 && item.badgeAriaLabel) {
    return `${tooltipLabel} (${item.badgeAriaLabel})`;
  }
  return tooltipLabel;
}

function NavRailItemBadge({ count }: { count: number }) {
  return (
    <span className="pointer-events-none absolute right-0.5 bottom-0 z-10 -translate-y-0.5">
      <CountBadge size="rail" value={count} />
    </span>
  );
}

function NavRailButton<T extends string>({
  item,
  isActive,
  onClick,
  buttonRef,
}: NavRailButtonProps<T>) {
  const tooltipLabel = item.tooltipLabel ?? item.label;
  const badgeCount = item.badgeCount != null && item.badgeCount > 0 ? item.badgeCount : null;

  // Glance labels only — close when the pointer leaves the icon.
  return (
    <Tooltip disableHoverablePopup>
      <TooltipTrigger
        render={
          <button
            ref={buttonRef}
            type="button"
            onClick={onClick}
            aria-label={navRailItemAriaLabel(item)}
            className={cn(
              'relative flex h-11 w-full shrink-0 cursor-pointer items-center justify-center overflow-visible rounded-none transition-colors [&_svg]:size-5 [&_svg]:shrink-0',
              isActive
                ? 'bg-(--muk-stage-rail-active-bg) text-primary'
                : 'bg-transparent text-muted-foreground hover:text-foreground',
            )}
          />
        }
      >
        {item.icon}
        {badgeCount != null ? <NavRailItemBadge count={badgeCount} /> : null}
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={0}>
        {tooltipLabel}
      </TooltipContent>
    </Tooltip>
  );
}

type NavRailProps<T extends string> = {
  /** Rail sections. Each item `value` is the drawer id. */
  groups: readonly NavRailGroup<T>[];
  /** Rail items kept apart from the scrolling groups. */
  pinnedItems?: readonly NavRailItem<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** Icon rail for selecting a dashboard drawer. Groups use ScrollArea; pinned items stay below. */
export function NavRail<T extends string>({
  groups,
  pinnedItems,
  value,
  onChange,
  className,
}: NavRailProps<T>) {
  const activeItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeItemRef.current?.scrollIntoView({ block: 'nearest' });
  }, [value]);

  return (
    <TooltipProvider>
      <div
        className={cn(
          'flex min-h-0 w-(--muk-stage-rail-width) shrink-0 flex-col self-stretch bg-(--muk-stage-rail-surface-bg)',
          className,
        )}
      >
        <ScrollArea className="min-h-0 flex-1">
          <div className="flex flex-col gap-0.5">
            {groups.map((group, groupIndex) => (
              <Fragment key={group.label ?? groupIndex}>
                {groupIndex > 0 ? <NavRailGroupSeparator /> : null}
                {group.items.map((item) => (
                  <NavRailButton
                    key={item.value}
                    item={item}
                    isActive={value === item.value}
                    onClick={() => onChange(item.value)}
                    buttonRef={value === item.value ? activeItemRef : undefined}
                  />
                ))}
              </Fragment>
            ))}
          </div>
        </ScrollArea>
        {pinnedItems && pinnedItems.length > 0 ? (
          <div className="flex shrink-0 flex-col gap-0.5">
            {pinnedItems.map((item) => (
              <NavRailButton
                key={item.value}
                item={item}
                isActive={value === item.value}
                onClick={() => onChange(item.value)}
                buttonRef={value === item.value ? activeItemRef : undefined}
              />
            ))}
          </div>
        ) : null}
      </div>
    </TooltipProvider>
  );
}
