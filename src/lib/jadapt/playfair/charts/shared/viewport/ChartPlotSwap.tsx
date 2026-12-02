import type { ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type ChartPlotSwapProps = {
  /** Which slot is in document flow (owns height). */
  active: 'a' | 'b';
  /** First keep-alive peer (e.g. Magnitude / Size ranking). */
  a: ReactNode;
  /** Second keep-alive peer (e.g. Mix ranking). */
  b: ReactNode;
};

const IN_FLOW_CLASS = 'relative w-full';
/** Out of flow but full width — ChartViewport can still measure (never `display: none`). */
const KEEP_ALIVE_CLASS = 'pointer-events-none invisible absolute inset-x-0 top-0 w-full';

/**
 * Keeps two chart bodies mounted and swaps which one owns layout height.
 *
 * Inactive slot is `absolute` + `invisible` (not `hidden` / `display: none`) so
 * `ChartViewport` retains a real width and keeps painting. Active slot is
 * in-flow so pane height follows only the visible plot — avoids a dual-mount
 * empty slab when the two bodies differ in height.
 */
export function ChartPlotSwap({ active, a, b }: ChartPlotSwapProps) {
  const aActive = active === 'a';

  return (
    <div className="relative w-full">
      <div
        className={cn(aActive ? IN_FLOW_CLASS : KEEP_ALIVE_CLASS)}
        aria-hidden={aActive ? undefined : true}
      >
        {a}
      </div>
      <div
        className={cn(aActive ? KEEP_ALIVE_CLASS : IN_FLOW_CLASS)}
        aria-hidden={aActive ? true : undefined}
      >
        {b}
      </div>
    </div>
  );
}
