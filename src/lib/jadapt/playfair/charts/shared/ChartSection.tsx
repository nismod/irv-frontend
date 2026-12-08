import type { ReactNode } from 'react';

import { StatBlock } from '@/lib/playfair/figure/StatBlock';

import { ChartFigure } from './ChartFigure';

type ChartSectionProps = {
  title?: string;
  /** Tooltip beside the title. */
  info?: ReactNode;
  /**
   * Place and series filters under the title — muted context, not controls.
   * Presentation toggles go on `view` (ChartViewCaption).
   */
  subtitle?: ReactNode;
  /**
   * Chart-local presentation row (View: Mix / mark / sort).
   * Pass ChartViewCaption — not dashboard route “view”.
   */
  view?: ReactNode;
  /**
   * Selection pin caption under `view` (ChartSelectedCaption).
   * Lives in the StatBlock copy column — not the encoding legend.
   */
  selected?: ReactNode;
  /**
   * End-aligned control beside the title+subtitle column.
   * Title→subtitle spacing does not depend on action height.
   * Shown after busy / error when those are set.
   */
  action?: ReactNode;
  /**
   * Compact header spinner. Passed through to StatBlock; no reserved gutter when false.
   */
  busy?: boolean;
  /**
   * Settled failure mark. Suppressed while `busy`.
   * Pass `errorDetail` for the tooltip sentence.
   */
  error?: boolean;
  /** Tooltip sentence when `error` is set. */
  errorDetail?: ReactNode;
  /**
   * Encoding legend only (Size, Mix, series, doughnut rows).
   * Mount the pin on `selected`.
   */
  legend?: ReactNode;
  /**
   * Meta-type StatCell readouts after View/Selected in the StatBlock copy
   * column. Header→body gap separates them from the legend — not ChartFigure.
   * Ranking expand is `footer`. Scoreboards without a legend still use
   * StatBlock `metrics`.
   */
  figures?: ReactNode;
  /** Content under the graphic — e.g. ranked-bar Show all / more / less. */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * Chart-panel entry: StatBlock chrome around `ChartFigure`.
 * Mount inside `ForegroundPanel` (or a tabbed panel body that supplies that
 * frame). Prefer this over mounting `ChartFigure` directly.
 *
 * Panel taxonomy (top → bottom):
 * - `title` (+ `info` / busy / error / `action`) — identity
 * - `subtitle` — muted place + filter context (not controls)
 * - `view` — chart-local presentation (ChartViewCaption); not route “view”
 * - `selected` — pin caption (ChartSelectedCaption); after view
 * - `figures` — meta StatCell readouts (copy column; before header→body gap)
 * - `legend` — encoding only (Size / Mix / series)
 * - `children` — plot / body
 * - `footer` — Show all / more / less
 *
 * Optional busy / error marks track this section’s own fetch. Multiple
 * comparable plots: nest `ChartSubplotStack` and share a value domain via
 * `sharedBarValueDomain` on each bar plot’s `xDomain`.
 */
export function ChartSection({
  title,
  subtitle,
  view,
  selected,
  info,
  action,
  busy,
  error,
  errorDetail,
  legend,
  figures,
  footer,
  children,
}: ChartSectionProps) {
  return (
    <StatBlock
      title={title}
      subtitle={subtitle}
      view={view}
      selected={selected}
      figures={figures}
      info={info}
      action={action}
      busy={busy}
      error={error}
      errorDetail={errorDetail}
    >
      <ChartFigure legend={legend} footer={footer}>
        {children}
      </ChartFigure>
    </StatBlock>
  );
}
