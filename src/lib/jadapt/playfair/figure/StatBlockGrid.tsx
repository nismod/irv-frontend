import type { CSSProperties, ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

const DEFAULT_COLUMNS = `repeat(auto-fit, minmax(min(100%, var(--play-stat-cell-min)), 1fr))`;

type StatBlockGridProps = {
  children: ReactNode;
  className?: string;
  /**
   * Minimum track width for auto-fit. Default uses `--play-stat-cell-min`
   * (8rem). Ancestors may set `--play-stat-grid-columns` to a fixed template.
   * An explicit `minCellWidth` opts out of that ancestor template and builds
   * a local auto-fit track.
   */
  minCellWidth?: string;
};

/**
 * Definition-list grid for StatCell children.
 * Default packing is auto-fit from `--play-stat-cell-min`. Callers (or
 * composition CSS) may set `--play-stat-grid-columns` on an ancestor when
 * auto-fit alone would under- or over-pack for the host width.
 */
export function StatBlockGrid({ children, className, minCellWidth }: StatBlockGridProps) {
  if (!hasRenderableContent(children)) {
    return null;
  }

  const style: CSSProperties = {
    columnGap: 'var(--play-stat-grid-column-gap)',
    rowGap: 'var(--play-stat-grid-row-gap)',
    gridTemplateColumns:
      minCellWidth != null
        ? `repeat(auto-fit, minmax(min(100%, ${minCellWidth}), 1fr))`
        : `var(--play-stat-grid-columns, ${DEFAULT_COLUMNS})`,
  };

  return (
    <dl className={cn('grid', className)} style={style}>
      {children}
    </dl>
  );
}
