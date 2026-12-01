import { Info } from 'lucide-react';
import type { ReactNode } from 'react';

import {
  INFO_TOOLTIP_CONTENT_SIDE_OFFSET,
  infoTooltipContentClassName,
  infoTooltipIconClassName,
  infoTooltipTriggerClassName,
} from '@/lib/mukhda/components/bespoke/tooltip/info/infoTooltipStyles';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/lib/mukhda/components/shadcn/tooltip';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type InfoTooltipProps = {
  content: ReactNode;
  /** Accessible name for the icon button. */
  srLabel?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  triggerClassName?: string;
};

/** Standard info-icon trigger with a help tooltip for inline labels and stats. */
export function InfoTooltip({
  content,
  srLabel = 'More information',
  side = 'top',
  triggerClassName,
}: InfoTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              aria-label={srLabel}
              className={cn(infoTooltipTriggerClassName, triggerClassName)}
            />
          }
        >
          <Info className={infoTooltipIconClassName} />
        </TooltipTrigger>
        <TooltipContent
          side={side}
          sideOffset={INFO_TOOLTIP_CONTENT_SIDE_OFFSET}
          className={infoTooltipContentClassName}
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
