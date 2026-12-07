import type { ReactNode } from 'react';

import {
  INFO_TOOLTIP_CONTENT_SIDE_OFFSET,
  infoTooltipContentClassName,
} from '@/lib/mukhda/components/bespoke/tooltip/info/infoTooltipStyles';
import { badgeVariants } from '@/lib/mukhda/components/shadcn/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/lib/mukhda/components/shadcn/tooltip';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type UnavailableStatusProps = {
  /** Tooltip sentence explaining the failure. */
  detail: ReactNode;
  /** Visible chip label. */
  label?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
};

/**
 * Compact settled-failure mark for chrome headers.
 * Always-visible short label; hover/focus shows `detail`. Peer of BusySpinner —
 * parents show this when settled error and not busy.
 * Uses a non-button trigger so it can sit inside ExpandableCard’s header button.
 */
export function UnavailableStatus({
  detail,
  label = 'Unavailable',
  side = 'top',
}: UnavailableStatusProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <span
              tabIndex={0}
              role="status"
              aria-label={label}
              className={cn(
                badgeVariants({ variant: 'destructive' }),
                'cursor-help focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
              )}
              onClick={(event) => {
                event.stopPropagation();
              }}
              onPointerDown={(event) => {
                event.stopPropagation();
              }}
            />
          }
        >
          {label}
        </TooltipTrigger>
        <TooltipContent
          side={side}
          sideOffset={INFO_TOOLTIP_CONTENT_SIDE_OFFSET}
          className={infoTooltipContentClassName}
        >
          {detail}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
