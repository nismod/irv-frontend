import type { ReactNode } from 'react';

import { controlButtonClassName } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlButton';
import { ControlGlanceTooltip } from '@/lib/mukhda/components/bespoke/stage-dashboard/controls/ControlGlanceTooltip';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { ControlPopoverTrigger, controlPopoverTriggerClassName } from './ControlPopover';

export type ControlPopoverGlanceTriggerProps = {
  /** Accessible name and glance tip copy. */
  label: string;
  /** Suppress tip while the control popover is open. */
  disabled?: boolean;
  children: ReactNode;
};

/**
 * Control popover trigger with a rail-aligned glance tip.
 * Nests TooltipTrigger → PopoverTrigger → square button so the tip dismisses
 * with the pointer and does not wrap a second tooltip root (`ControlButton`).
 */
export function ControlPopoverGlanceTrigger({
  label,
  disabled = false,
  children,
}: ControlPopoverGlanceTriggerProps) {
  return (
    <ControlGlanceTooltip
      label={label}
      disabled={disabled}
      render={
        <ControlPopoverTrigger
          render={
            <button
              type="button"
              aria-label={label}
              className={cn(controlButtonClassName, controlPopoverTriggerClassName)}
            />
          }
        />
      }
    >
      {children}
    </ControlGlanceTooltip>
  );
}
