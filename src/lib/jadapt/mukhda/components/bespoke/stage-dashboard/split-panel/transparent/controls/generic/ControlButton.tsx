import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { ControlGlanceTooltip } from './ControlGlanceTooltip';

/** Shared square chrome for stage control buttons and popover trigger leaves. */
export const controlButtonClassName =
  'flex size-9 cursor-pointer items-center justify-center rounded-none border-0 bg-(--muk-stage-control-button-bg) text-foreground transition-colors hover:bg-(--muk-stage-control-button-hover-bg) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';

export type ControlButtonProps = Omit<
  ComponentPropsWithoutRef<'button'>,
  'aria-label' | 'children' | 'type' | 'title'
> & {
  children?: ReactNode;
  className?: string;
  ariaLabel: string;
  /** Glance tip copy; defaults to `ariaLabel`. */
  tooltipLabel?: string;
};

/**
 * Square icon button for stage-dashboard control stacks.
 * Glance tip matches the nav rail (leaves with the pointer). Mount under a
 * `TooltipProvider` (`ControlPanel`).
 * Mukhda: disabled keeps pointer events so cursor-not-allowed is visible.
 */
export function ControlButton({
  className,
  children,
  ariaLabel,
  tooltipLabel = ariaLabel,
  ...buttonProps
}: ControlButtonProps) {
  return (
    <ControlGlanceTooltip
      label={tooltipLabel}
      render={
        <button
          type="button"
          className={cn(controlButtonClassName, className)}
          aria-label={ariaLabel}
          {...buttonProps}
        />
      }
    >
      {children}
    </ControlGlanceTooltip>
  );
}
