import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import {
  chartInteractiveMutedLabelHoverClassName,
  chartSelectedUnderlineClassName,
} from '@/lib/playfair/charts/theme/chartStyleRecipes';

type ChartLegendItemProps = {
  /** Encoding mark. Omit for text-only keys (e.g. Mix End label). */
  swatch?: ReactNode;
  label: ReactNode;
  /**
   * Selected sibling in a row of peers — semibold + underline, same cue as
   * `StatCell` on the profile scoreboard and SVG category ticks.
   */
  emphasized?: boolean;
  /**
   * When true and not `emphasized`, provisional hover matches selectable
   * StatCell labels (foreground only — no weight, so flow rows do not
   * reflow). Set by segment lists that wrap this row in a select control.
   */
  interactive?: boolean;
};

/**
 * Sole encoding legend row chrome. Owns the type line-box (`leading-none`)
 * so categorical color keys — selectable or read-only — share one height
 * inside `ChartLegend`’s wrap. Underline-offset paints below without
 * inflating `gap-y`.
 */
export function ChartLegendItem({
  swatch,
  label,
  emphasized = false,
  interactive = false,
}: ChartLegendItemProps) {
  return (
    <span
      className={
        emphasized
          ? cn(
              'inline-flex items-center gap-1.5 text-xs leading-none font-semibold text-foreground',
              chartSelectedUnderlineClassName,
            )
          : cn(
              'inline-flex items-center gap-1.5 text-xs leading-none text-muted-foreground',
              interactive ? chartInteractiveMutedLabelHoverClassName : undefined,
            )
      }
    >
      {swatch ?? null}
      {label}
    </span>
  );
}
