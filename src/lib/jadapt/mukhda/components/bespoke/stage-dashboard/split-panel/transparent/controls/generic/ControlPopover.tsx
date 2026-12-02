import type { ComponentProps } from 'react';

import {
  Popover,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTrigger,
} from '@/lib/mukhda/components/shadcn/popover';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

type PopoverRootProps = ComponentProps<typeof Popover>;
type PopoverTriggerProps = ComponentProps<typeof PopoverTrigger>;

/**
 * Popover root for stage control panels. Pair with ControlPopoverTrigger and ControlPopoverContent.
 * Popover open/close is ephemeral chrome — leave uncontrolled; Base UI dismiss keeps one sibling open at a time.
 * Callers own popover body state (values, query, …) only. Optional `defaultOpen` for initial open in snapshots.
 */
export function ControlPopover(props: PopoverRootProps) {
  return <Popover {...props} />;
}

/**
 * Popover trigger for stage control panels.
 * Prefer `ControlPopoverGlanceTrigger` for icon triggers with glance tips.
 */
export function ControlPopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverTrigger {...props} />;
}

/** Open-state classes for the square button leaf inside a popover trigger. */
export const controlPopoverTriggerClassName =
  'data-open:bg-(--muk-stage-control-button-hover-bg) data-popup-open:bg-(--muk-stage-control-button-hover-bg)';

/** Body classes when a control popover is taller than the trigger button. */
export const controlPopoverBodyClassName = 'justify-start py-3';

/** Internal divider between sections inside control popover bodies. */
export const controlPopoverSeparatorClassName =
  '-mx-3 mt-3 h-px shrink-0 bg-(--muk-stage-control-popover-separator)';

/** Flush popover body — min height matches ControlButton (`size-9`) for single-line content. */
export const controlPopoverSurfaceClassName = cn(
  'flex min-h-9 w-52 flex-col justify-center gap-0 rounded-none border-0 bg-(--muk-stage-control-button-hover-bg) px-3 py-0 text-foreground outline-hidden',
  typeClassName({ step: 'body' }),
);

/**
 * 1px external ring matching ControlPanelSeparator. Opt in for popovers
 * below a stack separator so open button + panel read as one surface.
 * Skip the leading control — no top separator; the ring would hit the nav.
 */
export const controlPopoverStackJoinClassName =
  'shadow-[0_0_0_1px_var(--muk-stage-control-panel-separator-bg)]';

export type ControlPopoverContentProps = ComponentProps<typeof PopoverPopup> &
  Pick<ComponentProps<typeof PopoverPositioner>, 'align' | 'alignOffset' | 'side' | 'sideOffset'>;

/** Popover content styled flush with stage control panels — unstyled catalogue chrome. */
export function ControlPopoverContent({
  className,
  side = 'right',
  align = 'start',
  sideOffset = 0,
  alignOffset = 0,
  children,
  ...props
}: ControlPopoverContentProps) {
  return (
    <PopoverPortal>
      <PopoverPositioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
      >
        <PopoverPopup
          className="z-50 rounded-none border-0 bg-transparent p-0 shadow-none outline-hidden"
          {...props}
        >
          <div className={cn(controlPopoverSurfaceClassName, className)}>{children}</div>
        </PopoverPopup>
      </PopoverPositioner>
    </PopoverPortal>
  );
}
