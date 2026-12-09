import { useMemo, type ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { rankedBarPercentAxis } from '@/lib/playfair/charts/band/bar/rankedBarPercentScale';
import { DoughnutChart } from '@/lib/playfair/charts/doughnut/DoughnutChart';
import { DoughnutChartLegend } from '@/lib/playfair/charts/doughnut/DoughnutChartLegend';
import type { DoughnutPaintSegment } from '@/lib/playfair/charts/doughnut/prepareDoughnutArcs';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartViewCaption } from '@/lib/playfair/charts/shared/ChartViewCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem, DoughnutSegment } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { compositionValueSuffix } from '@/lib/playfair/charts/shared/shareOfTotal';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { doughnutTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/doughnutTooltipPreset';
import { chartSegmentColor } from '@/lib/playfair/legend/panel/chartLegendColors';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import type { CompositionMark } from '@/pages/national/shared/controls/compositionMark';
import { NATIONAL_PROFILE_ERROR } from '@/pages/national/shared/profile/profileBlockTitle';

/**
 * One part of a place. Callers pass rows in paint order — the first row is
 * the top band. A null `value` keeps the category tick and draws no bar.
 * A null `share` does the same when the chart is in percentage mode.
 */
export type PlaceCompositionRow = {
  id: string;
  /** Short category-axis label. */
  axisLabel: string;
  /** Tooltip title. */
  tooltipLabel: string;
  /** Absolute part. */
  value: number | null;
  /** 0–100 share of the published whole. */
  share: number | null;
  /**
   * Shared fill for bars and doughnut wedges (category identity).
   * Part-to-whole charts (`markCaption`): when omitted, both marks use
   * paint-order `chartSegmentColor`. Bars-only peers: omit for neutral
   * magnitude bars. Pass `chartSegmentColorForId` when the painted subset
   * may be filtered so identity stays stable across place charts and Mix.
   */
  color?: string;
};

/** Axis label held while the profile fetches. No count, so no bar is drawn. */
export type PlaceCompositionSlot = {
  id: string;
  axisLabel: string;
};

type PlaceCompositionChartProps = {
  title: string;
  /** Same place line as the profile header, e.g. ``Kenya · Admin 0``. */
  subtitle: ReactNode;
  /**
   * Share / Compare toggle on the View: row under the place subtitle.
   * Pair with `mark` — the chart does not own toggle state.
   */
  markCaption?: ReactNode;
  /**
   * Omit for bars-only peers. When using `markCaption`, pass session mark
   * (`COMPOSITION_MARK_DEFAULT` is Share / doughnut). Share paints absolute
   * `value`; Absolute / Percentage only affect Compare bars via `isPercentage`.
   */
  mark?: CompositionMark;
  /** Center hole when `mark` is doughnut. Lib does not format. */
  center?: ReactNode;
  /** One figure before the encoding legend. The bars stay the chart. */
  figures?: ReactNode;
  rows: readonly PlaceCompositionRow[];
  /**
   * Paint order. Shown with no bar lengths while `busy`. Owns cold paint so
   * ChartSection does not need a header spinner when slots are present.
   */
  pendingSlots: readonly PlaceCompositionSlot[];
  busy: boolean;
  error: boolean;
  /** Percentage bars use `share` on a 0–100 axis. Absolute bars use `value`. */
  isPercentage: boolean;
  sizeLabel: string;
  /** Settled chart with nothing to draw. */
  emptyMessage: string;
  formatBarEnd: (value: number) => string;
  formatTooltipValue: (value: number) => string;
  /**
   * Compact count for the parenthesis when `isPercentage`.
   * Absolute bars use `row.share` and ignore this.
   */
  formatShareCount?: (n: number) => string;
  /**
   * Category currently chosen in the control. Null when that choice is not a
   * part on this chart. The id is a category, not a map feature. Bars underline
   * the category tick; doughnut underlines the matching legend row.
   */
  selectedId?: string | null;
  /**
   * Called with the clicked category id. Ignored while `busy`. The id is a
   * category, not a map feature. Pass `nextCategorySelection` so a second
   * click clears the pin (when a whole-state id exists).
   */
  onCategorySelect?: (id: string) => void;
  /**
   * Clears the pin to the layer whole (`total` / `all`). Shown on the
   * Selected legend row (and clickable doughnut center when wired). Omit when
   * the partition has no home id (e.g. wealth quintiles).
   */
  onSelectionDismiss?: () => void;
  /** Accessible name for the Selected dismiss control. */
  selectionDismissLabel?: string;
  /**
   * Idle Selected copy when `selectedId` is null and there is no outside pin.
   * Pass the whole-state label (`All`, `Total`) only when the layer selection
   * **is** that whole. When the layer can select ids outside this chart’s
   * parts (e.g. Females 15–49 on an age doughnut), resolve with
   * `resolveCategoryPartitionSelection` and omit this prop for `none` so the
   * caption defaults to `None` — or pass `selectionOutsideLabel` when this
   * chart owns that off-ladder pin and should show it dismissably.
   */
  selectionEmptyLabel?: string;
  /**
   * Layer pin that is not a row on this chart (e.g. Females 15–49 on Sex).
   * Renders as Selected with dismiss when `onSelectionDismiss` is set.
   * Do not put these labels in `selectionEmptyLabel` — empty has no dismiss.
   */
  selectionOutsideLabel?: string | null;
};

/**
 * Neutral place composition — bars when `mark` is omitted, or doughnut when
 * callers pass composition-mark state. Hover is local. `selectedId` is a
 * category, not a map feature, and a click reports that category. Selection
 * uses the same semibold + underline cue as the profile scoreboard (bar tick
 * or doughnut legend row). When `onCategorySelect` is set, the legend always
 * mounts Selected (idle `selectionEmptyLabel` or `None`) so height does not
 * jump; pass `onSelectionDismiss` only when a home id exists. Doughnut segment
 * rows do not show a dismiss X — Selected owns legend dismiss; the center may
 * still clear the pin. Paint order is the caller's. Part-to-whole charts
 * (`markCaption`) share category fills on Share and Compare marks: `row.color`
 * or paint-order `chartSegmentColor` (length = magnitude; color = identity
 * across Share↔Compare and Mix). Bars-only peers stay neutral magnitude unless
 * `row.color` is set. A null value keeps the tick and draws no bar; a null
 * share does the same in percentage mode. Zero is still a length. Share
 * (doughnut) arcs use absolute `value` only; null and zero stay in the legend.
 * The tooltip value keeps the painted number. A muted parenthesis adds the
 * share, or the compact count when the bar is already a percent. The place
 * total is not repeated on bars; pass `center` for the Share hole. While the
 * profile fetches, pending slots hold the plot (labels stay, lengths do not).
 * StatBlock does not spin when slots hold that skeleton — chrome stays put
 * and only values clear.
 */
export function PlaceCompositionChart({
  title,
  subtitle,
  markCaption,
  mark = 'bars',
  center,
  figures,
  rows,
  pendingSlots,
  busy,
  error,
  isPercentage,
  sizeLabel,
  emptyMessage,
  formatBarEnd,
  formatTooltipValue,
  formatShareCount,
  selectedId = null,
  onCategorySelect,
  onSelectionDismiss,
  selectionDismissLabel,
  selectionEmptyLabel,
  selectionOutsideLabel = null,
}: PlaceCompositionChartProps) {
  const highlight = useChartHighlight();
  const showDoughnut = mark === 'doughnut';
  // Gate on `markCaption` (not `mark`): `mark` defaults to `"bars"` for
  // bars-only peers that omit both. Caption presence marks part-to-whole.
  const categoryBarColors = markCaption != null;

  const pendingItems = useMemo<BarItem[]>(
    () =>
      pendingSlots.map((slot) => ({
        id: slot.id,
        label: slot.axisLabel,
        value: null,
      })),
    [pendingSlots],
  );

  const items = useMemo<BarItem[]>(
    () =>
      rows.map((row, index) => ({
        id: row.id,
        label: row.axisLabel,
        value: isPercentage ? row.share : row.value,
        color: row.color ?? (categoryBarColors ? chartSegmentColor(index) : undefined),
      })),
    [categoryBarColors, isPercentage, rows],
  );

  const pendingSegments = useMemo<DoughnutSegment[]>(
    () =>
      pendingSlots.map((slot) => ({
        id: slot.id,
        label: slot.axisLabel,
        value: null,
      })),
    [pendingSlots],
  );

  const segments = useMemo<DoughnutSegment[]>(
    () =>
      rows.map((row) => ({
        id: row.id,
        label: row.axisLabel,
        value: row.value,
        color: row.color,
      })),
    [rows],
  );

  const rowById = useMemo(() => {
    const byId = new Map<string, PlaceCompositionRow>();
    for (const row of rows) {
      byId.set(row.id, row);
    }
    return byId;
  }, [rows]);

  const BarTooltipContent = useMemo(() => {
    function PlaceCompositionBarTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      const detail = rowById.get(datum.id);
      const suffix = detail
        ? compositionValueSuffix({
            isPercentage,
            share: detail.share,
            absoluteCount: detail.value,
            formatCount: formatShareCount,
          })
        : null;
      return barTooltipPreset(
        { ...datum, label: detail?.tooltipLabel ?? datum.label },
        {
          formatValue: formatTooltipValue,
          suffix: suffix ?? undefined,
        },
      );
    }

    return PlaceCompositionBarTooltip;
  }, [formatShareCount, formatTooltipValue, isPercentage, rowById]);

  const DoughnutTooltipContent = useMemo(() => {
    function PlaceCompositionDoughnutTooltip({
      datum,
    }: ChartTooltipContentProps<DoughnutPaintSegment>) {
      const detail = rowById.get(datum.id);
      const suffix = detail
        ? compositionValueSuffix({
            isPercentage: false,
            share: detail.share,
            absoluteCount: detail.value,
          })
        : null;
      return doughnutTooltipPreset(
        { ...datum, label: detail?.tooltipLabel ?? datum.label },
        {
          formatValue: formatTooltipValue,
          suffix: suffix ?? undefined,
        },
      );
    }

    return PlaceCompositionDoughnutTooltip;
  }, [formatTooltipValue, rowById]);

  const percentAxis = isPercentage && (busy || items.length > 0);
  const chartItems = busy ? pendingItems : error ? [] : items;
  const chartSegments = busy ? pendingSegments : error ? [] : segments;
  const selectedRow = selectedId == null ? undefined : rowById.get(selectedId);
  const categoryClickable = onCategorySelect != null;
  // Pending slots hold structure — header spinner is only for charts without a skeleton.
  const headerBusy = busy && pendingSlots.length === 0;

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        view={markCaption != null ? <ChartViewCaption>{markCaption}</ChartViewCaption> : undefined}
        figures={figures}
        busy={headerBusy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={
          <>
            <ChartLegendSizeItem sizeLabel={sizeLabel} />
            {showDoughnut ? (
              <DoughnutChartLegend
                segments={chartSegments}
                selectedId={selectedId}
                onItemSelect={busy ? undefined : onCategorySelect}
                onHighlightChange={busy || error ? undefined : highlight.onHighlightChange}
              />
            ) : null}
          </>
        }
        selected={
          categoryClickable ? (
            <ChartSelectedCaption
              valueLabel={
                selectedRow?.tooltipLabel ??
                selectedRow?.axisLabel ??
                selectionOutsideLabel ??
                undefined
              }
              emptyLabel={selectionEmptyLabel}
              onDismiss={
                busy || (selectedId == null && selectionOutsideLabel == null)
                  ? undefined
                  : onSelectionDismiss
              }
              dismissLabel={selectionDismissLabel}
            />
          ) : null
        }
      >
        {showDoughnut ? (
          <DoughnutChart
            segments={chartSegments}
            center={center}
            ariaLabel={title}
            TooltipContent={busy || error ? undefined : DoughnutTooltipContent}
            emptyState={error ? '' : emptyMessage}
            {...(busy || error ? {} : highlight)}
            selectedId={selectedId}
            onItemSelect={busy ? undefined : onCategorySelect}
          />
        ) : (
          <BarChart
            orientation="horizontal"
            items={chartItems}
            formatValue={formatBarEnd}
            {...rankedBarPercentAxis(percentAxis)}
            ariaLabel={title}
            TooltipContent={busy ? undefined : BarTooltipContent}
            emptyState={error ? '' : emptyMessage}
            {...(busy ? {} : highlight)}
            selectedId={selectedId}
            onItemSelect={busy ? undefined : onCategorySelect}
          />
        )}
      </ChartSection>
    </ForegroundPanel>
  );
}
