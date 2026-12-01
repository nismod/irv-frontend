import type { CSSProperties, ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePanelGrid.css';

export { STAGE_PANEL_PAIR_MIN } from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stagePanelTypes';

type StagePanelGridProps = {
  children: ReactNode;
};

/**
 * Wrapping row of stage panels. Width is this row, not the viewport.
 * Below `STAGE_PANEL_PAIR_MIN` non-full panels stack at full row width so
 * role max caps (and `grow={0}`) do not leave a jagged column. Above that,
 * a panel shares the row when its minimum fits beside a sibling; peers
 * stretch to a shared height. A panel that wraps fills the next line so a
 * short card is never left beside a tall one.
 *
 * National figure charts use `NationalFigureMosaic` → mukhda `StageMasonry`
 * (height-aware densify, stable tile identity); Overview figure controls are
 * a masonry tile, not a StagePanel strip. Keep StagePanelGrid for section
 * chrome (intros, LayerIntro).
 */
export function StagePanelGrid({ children }: StagePanelGridProps) {
  if (!hasRenderableContent(children)) {
    return null;
  }

  return <div className="muk-stage-panel-grid">{children}</div>;
}

type StagePanelProps = {
  children: ReactNode;
  /**
   * Width the panel needs before it will share a row.
   * `100%` puts it on its own line at full row width (a heading).
   */
  min: string;
  /** Share of leftover space on the row. Default 1. */
  grow?: number;
  /** Caps a short panel so it does not run across the row when paired. */
  max?: string;
};

/**
 * One panel in `StagePanelGrid`. Does not shrink below `min` unless the row
 * itself is narrower. Role flex/max values are set as `*-role` / `cap` custom
 * properties so the grid’s stack container query can override via
 * `--muk-stage-panel-basis|min|max|grow` without an inline style winning.
 */
export function StagePanel({ children, min, grow = 1, max }: StagePanelProps) {
  if (!hasRenderableContent(children)) {
    return null;
  }

  const full = min === '100%';
  const style: CSSProperties = {
    ['--muk-stage-panel-grow-role' as string]: full ? 0 : grow,
    ['--muk-stage-panel-basis-role' as string]: min,
    ['--muk-stage-panel-min-role' as string]: full ? '100%' : `min(${min}, 100%)`,
    ['--muk-stage-panel-cap' as string]: full ? '100%' : (max ?? '100%'),
  };

  return (
    <div className={cn('muk-stage-panel', full && 'muk-stage-panel--full')} style={style}>
      {children}
    </div>
  );
}
