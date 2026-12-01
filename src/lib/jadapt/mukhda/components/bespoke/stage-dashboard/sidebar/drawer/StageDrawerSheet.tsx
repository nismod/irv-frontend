import { PanelLeftClose } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';

import { CountBadge } from '@/lib/mukhda/components/bespoke/badge/CountBadge';
import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import {
  navRailItemAriaLabel,
  type NavRailGroup,
  type NavRailItem,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/sidebar/rail/NavRail';
import { ControlButton } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/generic/ControlButton';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { ScrollArea } from '@/lib/mukhda/components/shadcn/scroll-area';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/lib/mukhda/components/shadcn/sheet';
import { TooltipProvider } from '@/lib/mukhda/components/shadcn/tooltip';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

import { DrawerPanel } from './DrawerPanel';
import { DrawerSectionSeparator } from './DrawerSectionSeparator';
import { railDestinationGroups, railSelectGroups } from './railSwitcher';

/**
 * Scrim strip to the right of the panel — sized to one `ControlButton` (`size-9`
 * / `w-9`) so the panel-close control sits in the blur band, not in the sheet.
 */
const STAGE_DRAWER_SHEET_GUTTER = '2.25rem';

type StageDrawerSheetProps<T extends string> = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Rail sections. Labels become the section switcher; icons appear on destination rows when `drawer` is omitted. */
  groups: readonly NavRailGroup<T>[];
  /** Rail items kept apart from the scrolling groups. */
  pinnedItems?: readonly NavRailItem<T>[];
  activeDrawer: T;
  onDrawerChange: (drawer: T) => void;
  /**
   * Drawer body. Omit on a scroll presentation — the sheet lists the other
   * rail destinations instead.
   */
  drawer?: ReactNode;
};

/**
 * Full-height sheet for narrow viewports.
 * Panel-close sits in the right scrim gutter (control-panel idiom); tapping the
 * blurred strip still dismisses. The section Select band stays select-only.
 * The switcher stays open when the destination changes.
 */
export function StageDrawerSheet<T extends string>({
  open,
  onOpenChange,
  groups,
  pinnedItems,
  activeDrawer,
  onDrawerChange,
  drawer,
}: StageDrawerSheetProps<T>) {
  const showDrawer = hasRenderableContent(drawer);
  const destinations = showDrawer ? [] : railDestinationGroups(groups, pinnedItems, activeDrawer);

  let body: ReactNode = null;
  if (showDrawer) {
    body = drawer;
  } else if (destinations.length > 0) {
    body = (
      <DrawerPanel>
        <nav aria-label="Sections" className="flex flex-col gap-(--muk-drawer-panel-stack-gap)">
          {destinations.map((group, index) => (
            <Fragment key={group.label ?? group.items[0]?.value ?? index}>
              {index > 0 ? <DrawerSectionSeparator /> : null}
              <div className="flex flex-col gap-(--muk-size-space-xs)">
                {group.items.map((item) => (
                  <DestinationRow key={item.value} item={item} onDrawerChange={onDrawerChange} />
                ))}
              </div>
            </Fragment>
          ))}
        </nav>
      </DrawerPanel>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="h-full max-w-none gap-0 overflow-visible bg-(--muk-stage-drawer-surface-bg) p-0 text-foreground data-[side=left]:sm:max-w-none"
        style={{
          width: `calc(100% - ${STAGE_DRAWER_SHEET_GUTTER})`,
        }}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Sidebar</SheetTitle>
          <SheetDescription>Choose a section.</SheetDescription>
        </SheetHeader>

        {/*
          Flush top-right in the scrim gutter (panel `left-full`).
          absolute survives sheet translate containing blocks (unlike `fixed`).
        */}
        <div className="absolute top-0 left-full z-10" style={{ width: STAGE_DRAWER_SHEET_GUTTER }}>
          <TooltipProvider>
            <ControlButton
              ariaLabel="Close sidebar"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              <PanelLeftClose />
            </ControlButton>
          </TooltipProvider>
        </div>

        <div className="shrink-0 border-b border-border p-(--muk-padding-compact)">
          <SelectField
            label="Section"
            groups={railSelectGroups(groups, pinnedItems)}
            value={activeDrawer}
            onValueChange={onDrawerChange}
          />
        </div>
        {body ? <ScrollArea className="min-h-0 flex-1">{body}</ScrollArea> : null}
      </SheetContent>
    </Sheet>
  );
}

/** Same hit target and icon size as the desktop rail. Not catalogue Button — sm is a field control. */
function DestinationRow<T extends string>({
  item,
  onDrawerChange,
}: {
  item: NavRailItem<T>;
  onDrawerChange: (drawer: T) => void;
}) {
  const badgeCount = item.badgeCount != null && item.badgeCount > 0 ? item.badgeCount : null;

  return (
    <button
      type="button"
      aria-label={navRailItemAriaLabel(item)}
      className="flex h-11 w-full shrink-0 cursor-pointer items-center gap-(--muk-size-space-sm) rounded-md px-(--muk-size-space-sm) text-left text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-5 [&_svg]:shrink-0"
      onClick={() => {
        onDrawerChange(item.value);
      }}
    >
      {hasRenderableContent(item.icon) ? (
        <span className="relative inline-flex size-5 shrink-0 items-center justify-center">
          {item.icon}
          {badgeCount != null ? (
            <span className="pointer-events-none absolute -right-1 -bottom-1 z-10">
              <CountBadge size="rail" value={badgeCount} />
            </span>
          ) : null}
        </span>
      ) : null}
      <TypeText as="span" step="label" weight="medium">
        {item.label}
      </TypeText>
    </button>
  );
}
