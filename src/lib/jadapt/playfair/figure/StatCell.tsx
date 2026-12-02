import type { ReactNode } from 'react';

import { LabelWithInfo } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import {
  chartInteractiveLabelResetClassName,
  chartInteractiveMutedLabelHoverClassName,
  chartSelectedUnderlineClassName,
} from '@/lib/playfair/charts/theme/chartStyleRecipes';

type StatCellProps = {
  label: string;
  /** Tooltip beside the label. */
  info?: ReactNode;
  /**
   * Formatted figure. `$` and `%` belong in this string.
   * A word unit (`km²`, `people`) is `unit`, not part of the figure.
   */
  value: ReactNode;
  /**
   * Word unit after the figure, before `delta` — part of the measure
   * (`km²`, `people`, `facilities`). Same step and weight as the figure
   * (matches map / callout / tooltip). Newline-separated units still stack
   * under the figure when a caller passes them. Secondary context (`of N`,
   * percent shares) belongs in `delta`, not here. Omit when empty, and for
   * a placeholder or missing figure.
   */
  unit?: string;
  /**
   * Optional secondary readout beside the value (muted). Percent shares,
   * Region Rank `of N`, signed deltas — not the measure unit.
   */
  delta?: ReactNode;
  /**
   * Selected name in a row of siblings. Semibold and underlined.
   * Omit on a row with one cell.
   */
  emphasized?: boolean;
  /**
   * When set, the label is a control that changes selection.
   * Styles still come from `emphasized`; omit for a read-only label.
   * Hover (when not selected) uses provisional emphasis: foreground only
   * (no weight — avoids reflow beside siblings).
   * Does not make the value clickable.
   */
  onLabelSelect?: () => void;
  /**
   * `default` — label above figure (scoreboards / multi-cell grids).
   * `inline` — label (+ info) and figure on one baseline row; shrink-wraps
   * so a single metric does not stretch across chart chrome. Still uses
   * `dt`/`dd` — mount inside a `dl` (`StatBlockGrid`, or a lone `dl` with
   * `w-fit`).
   */
  layout?: 'default' | 'inline';
  className?: string;
};

/**
 * Labeled figure with optional unit, info, and delta. Place inside a `dl`
 * (`StatBlockGrid` or a shrink-wrapped lone list for `layout="inline"`).
 * Figure and unit share meta + medium weight and sit as one measure
 * (word-space tight); delta stays muted secondary context with
 * `--play-stat-value-delta-gap` between figure and delta. `layout="inline"`
 * puts label and figure on one baseline row with `--play-stat-inline-gap`
 * so label, value, and unit share a line. Row gap is 0 so a wrapped share
 * (`basis-full`) sits as tight under the figure as the label sits above it
 * in `default`. Multi-line `unit` stacks under the number. `min-w-0` keeps
 * contents inside the cell.
 */
export function StatCell({
  label,
  info,
  value,
  unit,
  delta,
  emphasized = false,
  onLabelSelect,
  layout = 'default',
  className,
}: StatCellProps) {
  const showUnit = hasRenderableContent(unit);
  const showDelta = hasRenderableContent(delta);
  const inline = layout === 'inline';
  // Soft-break units (`…\n…`): first segment stays beside the number;
  // remaining lines stack under the figure (not indented under the first
  // unit word).
  const unitLines = showUnit && typeof unit === 'string' ? unit.split('\n') : [];
  const unitPrimary = unitLines[0];
  const unitRest = unitLines.length > 1 ? unitLines.slice(1).join('\n') : undefined;
  // No font-[inherit] on the button — it overrides TypeText weight.
  // Underline via chart recipe (skip-ink none) — not TypeText's bare underline.
  const labelClassName = cn(
    emphasized ? chartSelectedUnderlineClassName : undefined,
    onLabelSelect ? chartInteractiveLabelResetClassName : undefined,
    onLabelSelect && !emphasized ? chartInteractiveMutedLabelHoverClassName : undefined,
  );
  const labelText = onLabelSelect ? (
    <TypeText
      as="button"
      type="button"
      step="meta"
      emphasis={emphasized ? 'default' : 'muted'}
      weight={emphasized ? 'semibold' : undefined}
      className={labelClassName}
      onClick={onLabelSelect}
    >
      {label}
    </TypeText>
  ) : (
    <TypeText
      step="meta"
      emphasis={emphasized ? 'default' : 'muted'}
      weight={emphasized ? 'semibold' : undefined}
      className={labelClassName}
    >
      {label}
    </TypeText>
  );

  const primaryFigure = (
    <span className="inline-flex min-w-0 flex-wrap items-baseline gap-x-[0.25em]">
      <TypeText as="span" step="meta" tabular weight="medium">
        {value}
      </TypeText>
      {unitPrimary != null && unitPrimary !== '' ? (
        <TypeText as="span" step="meta" weight="medium">
          {unitPrimary}
        </TypeText>
      ) : null}
    </span>
  );

  const figure =
    unitRest != null && unitRest !== '' ? (
      <span className="flex min-w-0 flex-col items-start">
        {primaryFigure}
        <TypeText as="span" step="meta" weight="medium" tabular className="whitespace-pre-line">
          {unitRest}
        </TypeText>
      </span>
    ) : (
      primaryFigure
    );

  return (
    <div
      className={cn(
        'min-w-0',
        // Baseline keeps label · value · unit on one typographic line.
        inline && 'inline-flex w-fit max-w-full items-baseline',
        className,
      )}
      style={inline ? { columnGap: 'var(--play-stat-inline-gap)' } : undefined}
    >
      <dt className="m-0 min-w-0 shrink-0">
        <LabelWithInfo
          label={labelText}
          info={info}
          srLabel={info ? `About ${label}` : undefined}
          infoLayout="inline"
          // Meta step: optical nudge matches Lucide to the small x-height.
          infoIconAlign="optical"
        />
      </dt>
      <dd
        className="m-0 flex min-w-0 flex-wrap items-baseline"
        style={{
          columnGap: 'var(--play-stat-value-delta-gap)',
          // No row gap — wrapped share matches label→figure leading.
          rowGap: 0,
        }}
      >
        {figure}
        {showDelta ? delta : null}
      </dd>
    </div>
  );
}
