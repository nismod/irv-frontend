import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/** Inset for a title or readout row inside the cursor tooltip shell. */
export const cursorTooltipSectionPaddingClassName =
  'px-(--muk-cursor-tooltip-section-padding-x) py-(--muk-cursor-tooltip-section-padding-y)';

/**
 * Title + readout stack — shared by map `CursorTooltipSections` and chart
 * `ChartTooltip` so inset/gap stay in sync.
 */
export const cursorTooltipCompactStackClassName = 'flex flex-col gap-1 p-0 px-2 py-1.5';

/** Compact floating card chrome for cursor-positioned tooltips. */
export function cursorTooltipShellClassName(className?: string) {
  return cn(
    'bg-(--muk-cursor-tooltip-shell-bg) text-foreground',
    'rounded-none border border-border/60 p-(--muk-tooltip-padding) leading-snug shadow-sm',
    typeClassName({ step: 'meta' }),
    className,
  );
}
