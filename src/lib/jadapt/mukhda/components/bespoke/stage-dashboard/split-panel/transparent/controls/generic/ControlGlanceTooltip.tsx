import type { ComponentProps, ReactElement, ReactNode } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/lib/mukhda/components/shadcn/tooltip';

type TooltipContentSide = NonNullable<ComponentProps<typeof TooltipContent>['side']>;

export type ControlGlanceTooltipProps = {
  /** Visible tip text. */
  label: string;
  /**
   * Trigger host — a `button` or `ControlPopoverTrigger` with a nested button
   * `render`. Same Base UI `render` slot as the nav rail.
   */
  render: ReactElement;
  children: ReactNode;
  /** When true, the tip does not open (e.g. while a control popover is open). */
  disabled?: boolean;
  /** Default `left` — tips lean toward the rail on a top-left control stack. */
  side?: TooltipContentSide;
};

/**
 * Glance tooltip for stage control triggers.
 * Same dismiss policy as the nav rail: closes when the pointer leaves the icon
 * (`disableHoverablePopup`). Expects a `TooltipProvider` ancestor
 * (`ControlPanel` or an explicit wrap for standalone toggles).
 */
export function ControlGlanceTooltip({
  label,
  render,
  children,
  disabled = false,
  side = 'left',
}: ControlGlanceTooltipProps) {
  return (
    <Tooltip disableHoverablePopup disabled={disabled}>
      <TooltipTrigger render={render}>{children}</TooltipTrigger>
      <TooltipContent side={side} sideOffset={0}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
