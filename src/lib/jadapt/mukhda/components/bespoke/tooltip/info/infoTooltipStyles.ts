import { cn } from '@/lib/mukhda/utils/shadcn/utils';

export const infoTooltipIconClassName = 'size-3.5';

export const infoTooltipTriggerClassName =
  'inline-flex size-[1.125rem] shrink-0 cursor-help items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50';

/**
 * Sentence-length help on `TooltipContent` — width, leading, inverted text.
 * Type size inherits body from `TooltipContent` (one source of truth).
 * `text-background` stays last so merged classes cannot leave help copy
 * as foreground-on-foreground.
 */
export const infoTooltipContentClassName = cn('max-w-60 leading-snug', 'text-background');

export const INFO_TOOLTIP_CONTENT_SIDE_OFFSET = 6;
