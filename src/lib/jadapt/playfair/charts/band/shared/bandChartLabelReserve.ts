import {
  BAND_CHART_BAND_PADDING,
  BAND_CHART_HORIZONTAL_CATEGORY_COLUMN_PX,
  BAND_CHART_SLANTED_CATEGORY_BOTTOM_RESERVE,
  BAND_CHART_SLANTED_CATEGORY_LABEL_ANCHOR_DX,
  BAND_CHART_SLANTED_CATEGORY_LABEL_ANGLE,
  BAND_CHART_VALUE_BASELINE_LABEL_TOP_OFFSET,
  RANKED_BAR_VALUE_LABEL_MAX_CHARS,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import { RANKED_BAR_VERTICAL_MARGIN } from '@/lib/playfair/charts/band/shared/bandChartMargins';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { ChartMargin } from '@/lib/playfair/charts/shared/layout/ChartMargin';
import {
  CHART_AXIS_TICK_FONT_SIZE,
  CHART_AXIS_TICK_LENGTH,
} from '@/lib/playfair/charts/theme/chartThemeTokens';

/** Typography + offsets shared with BandValueLabelLayer and margin reserve math. */
export const BAND_VALUE_LABEL_TYPOGRAPHY = {
  horizontal: {
    primarySize: 11,
    secondarySize: 9,
    stackOffset: 6,
    endGap: 6,
  },
  vertical: {
    primarySize: 10,
    secondarySize: 8,
    topGap: 4,
    dualPrimaryOffset: 14,
  },
} as const;

export const BAND_REFERENCE_LABEL = {
  fontSize: 10,
  topOffset: 6,
  sublabelStack: 20,
} as const;

export const BAND_CENTER_LABEL = {
  fontSize: 11,
} as const;

export type BandChartPlotMarginFeatures = {
  orientation: ResolvedBandChartOrientation;
  /** Primary (and optional secondary) value labels above column tops. */
  hasColumnTopValueLabels?: boolean;
  hasDualColumnTopValueLabels?: boolean;
  /** Bar-end value labels to the right of horizontal bars. */
  hasBarEndValueLabels?: boolean;
  hasDualBarEndValueLabels?: boolean;
  /** ContextBarChart always renders a primary + secondary bar-end pair. */
  hasContextBarEndLabels?: boolean;
  /** Ranked-bar reference line labels above the plot. */
  hasReferenceLineLabels?: boolean;
  hasReferenceLineSublabels?: boolean;
  /** Zero / min value tick above the horizontal value baseline. */
  hasValueBaselineLabel?: boolean;
  /** Diverging center baseline label above (horizontal) or beside (vertical) the plot. */
  hasCenterLabel?: boolean;
  /** Diverging signed values rendered below negative columns (vertical). */
  hasNegativeColumnValueLabels?: boolean;
  /** Category axis dual-line ticks (label + sublabel). */
  hasCategorySublabels?: boolean;
  /** Slanted x-axis category ticks (vertical orientation / wide panel). */
  hasSlantedCategoryLabels?: boolean;
  /** Diverging center baseline label west of the plot (vertical only). */
  verticalCenterLabelLeftReserve?: number;
};

export function columnTopValueLabelReserve(hasDual: boolean): number {
  const { vertical } = BAND_VALUE_LABEL_TYPOGRAPHY;
  return hasDual
    ? vertical.dualPrimaryOffset + vertical.primarySize + 4
    : vertical.topGap + vertical.primarySize + 4;
}

export function barEndValueLabelRightReserve(hasDual: boolean): number {
  return hasDual ? 100 : 80;
}

const RANKED_BAR_CATEGORY_LABEL_OFFSET = 9;
const RANKED_BAR_VALUE_CHAR_WIDTH = 6.5;
/** Clip guard after the last glyph — same as the name column, not a second gutter. */
const RANKED_BAR_VALUE_LABEL_PAD = 4;
/** Hugging value-column floor, and clip for a centered domain-max tick (`100%`). */
const RANKED_BAR_MIN_RIGHT = 24;
const RANKED_BAR_COMPACT_BOTTOM = 8;
const RANKED_BAR_COMPACT_TOP = 8;

function estimateBandTextWidth(label: string, charWidth: number) {
  return label.length * charWidth;
}

/** Category-label width inside the name column, after the tick and the label offset. */
export function rankedBarCategoryLabelTextMaxWidth(columnPx: number): number {
  return Math.max(0, columnPx - CHART_AXIS_TICK_LENGTH - RANKED_BAR_CATEGORY_LABEL_OFFSET);
}

/** Right value column at a character cap — not the longest painted value. */
export function rankedBarValueRightReserve(charCount: number): number {
  const { endGap } = BAND_VALUE_LABEL_TYPOGRAPHY.horizontal;

  return Math.max(
    RANKED_BAR_MIN_RIGHT,
    endGap + charCount * RANKED_BAR_VALUE_CHAR_WIDTH + RANKED_BAR_VALUE_LABEL_PAD,
  );
}

/**
 * Horizontal right gutter for zero-baseline bars — full value column.
 * Stable (not tied to local painted max) so sibling plots that share an
 * `xDomain` keep the same `innerWidth` and pixel scale. Center baselines
 * use `RANKED_BAR_MIN_RIGHT` instead (end labels sit inside the scale).
 */
export function rankedBarHorizontalRightReserve(): number {
  return rankedBarValueRightReserve(RANKED_BAR_VALUE_LABEL_MAX_CHARS);
}

/**
 * Horizontal ranked gutters: a reserved name column and value-label cap.
 * Names ellipsis to the column. Right inset is the stable value column
 * (or a compact clip for center baselines).
 */
export function resolveRankedBarHorizontalPlotMargin({
  showsValueBaselineLabel = false,
  hasReferenceLineLabels = false,
  hasReferenceLineSublabels = false,
  center = false,
}: {
  showsValueBaselineLabel?: boolean;
  hasReferenceLineLabels?: boolean;
  hasReferenceLineSublabels?: boolean;
  /** Center baseline — end labels sit inside the scale range. */
  center?: boolean;
} = {}): ChartMargin {
  let top = RANKED_BAR_COMPACT_TOP;
  if (hasReferenceLineLabels) {
    top = referenceLineLabelTopReserve(hasReferenceLineSublabels);
  } else if (showsValueBaselineLabel) {
    top = valueBaselineLabelTopReserve();
  }

  return {
    top,
    right: center ? RANKED_BAR_MIN_RIGHT : rankedBarHorizontalRightReserve(),
    bottom: RANKED_BAR_COMPACT_BOTTOM,
    left: BAND_CHART_HORIZONTAL_CATEGORY_COLUMN_PX,
  };
}

/**
 * Extra pad beyond the end-label glyph budget so tips clear the plot edge.
 * Shared by horizontal and vertical center baselines.
 */
const DIVERGING_VALUE_GUTTER_PADDING = 8;
/** Floor for the painted value span after equal insets (px). */
const DIVERGING_MIN_VALUE_SPAN = 48;

/**
 * Equal insets so a diverging domain midpoint stays at the geometric center
 * of the usable span. Shrinks both sides equally when the remaining span
 * would fall below `minSpan`.
 */
function resolveSymmetricValueScaleInsets(
  size: number,
  preferredInset: number,
  minSpan: number,
): { start: number; end: number } {
  let inset = preferredInset;
  const span = size - 2 * inset;
  if (span < minSpan) {
    inset = Math.max(0, (size - minSpan) / 2);
  }

  return { start: inset, end: size - inset };
}

/**
 * Horizontal value-scale range for `baseline="center"`.
 *
 * End labels sit inside the scale (not in the outer plot margin — center
 * charts still use `RANKED_BAR_MIN_RIGHT`). Gutters are equal and sized from
 * the same character budget as zero-baseline ranked bars so:
 * - pixel zero stays fixed when painted signs change (e.g. region filter)
 * - bar-end labels (+ right, − left) are not clipped
 */
export function resolveDivergingHorizontalValueScaleRange(innerWidth: number): [number, number] {
  const { endGap } = BAND_VALUE_LABEL_TYPOGRAPHY.horizontal;
  const preferredInset =
    endGap +
    RANKED_BAR_VALUE_LABEL_MAX_CHARS * RANKED_BAR_VALUE_CHAR_WIDTH +
    DIVERGING_VALUE_GUTTER_PADDING;
  const { start, end } = resolveSymmetricValueScaleInsets(
    innerWidth,
    preferredInset,
    DIVERGING_MIN_VALUE_SPAN,
  );

  return [start, Math.max(start + 1, end)];
}

/**
 * Vertical value-scale range for `baseline="center"` (d3: `[yMax, yMin]`).
 *
 * Same symmetry rules as the horizontal twin: equal top/bottom insets from
 * label typography (height is font-driven, not string width) so the center
 * rule does not drift when only one sign is painted.
 */
export function resolveDivergingVerticalValueScaleRange(innerHeight: number): [number, number] {
  const { topGap, primarySize } = BAND_VALUE_LABEL_TYPOGRAPHY.vertical;
  const preferredInset = topGap + primarySize + DIVERGING_VALUE_GUTTER_PADDING;
  const { start, end } = resolveSymmetricValueScaleInsets(
    innerHeight,
    preferredInset,
    DIVERGING_MIN_VALUE_SPAN,
  );

  // Vertical scales map domain min → bottom (larger y), domain max → top.
  return [end, start];
}

export function valueBaselineLabelTopReserve(): number {
  return BAND_CHART_VALUE_BASELINE_LABEL_TOP_OFFSET + CHART_AXIS_TICK_FONT_SIZE + 4;
}

export function referenceLineLabelTopReserve(hasSublabel: boolean): number {
  const { fontSize, topOffset, sublabelStack } = BAND_REFERENCE_LABEL;
  return hasSublabel ? sublabelStack + fontSize + topOffset : topOffset + fontSize + 6;
}

export function negativeColumnValueLabelBottomReserve(): number {
  const { topGap, primarySize } = BAND_VALUE_LABEL_TYPOGRAPHY.vertical;
  return topGap + primarySize + 10;
}

export function categorySublabelBottomReserve(): number {
  return 56;
}

export function slantedCategoryLabelBottomReserve(): number {
  return BAND_CHART_SLANTED_CATEGORY_BOTTOM_RESERVE;
}

const SLANTED_CATEGORY_LABEL_LEFT_PAD = 2;
const SLANTED_CATEGORY_LABEL_CHAR_WIDTH_RATIO = 0.5;

/**
 * Insets the vertical category scale from the left so slanted x-axis labels
 * on the first column are not clipped by the plot edge.
 * `bandPadding` is paddingInner — bandwidth depends on inner only.
 */
export function resolveSlantedCategoryScaleRangeInset({
  innerWidth,
  categoryCount,
  maxLabelLength,
  bandPadding = BAND_CHART_BAND_PADDING,
}: {
  innerWidth: number;
  categoryCount: number;
  maxLabelLength: number;
  /** scaleBand paddingInner — used for the half-bandwidth estimate. */
  bandPadding?: number;
}): number {
  if (categoryCount <= 0 || maxLabelLength <= 0 || innerWidth <= 0) {
    return 0;
  }

  const step = innerWidth / categoryCount;
  const halfBand = (step * (1 - bandPadding)) / 2;
  const fontSize = CHART_AXIS_TICK_FONT_SIZE - 1;
  const textWidth = estimateBandTextWidth(
    'x'.repeat(maxLabelLength),
    fontSize * SLANTED_CATEGORY_LABEL_CHAR_WIDTH_RATIO,
  );
  const angleRad = (Math.abs(BAND_CHART_SLANTED_CATEGORY_LABEL_ANGLE) * Math.PI) / 180;
  const labelLeftExtent =
    textWidth * Math.cos(angleRad) - BAND_CHART_SLANTED_CATEGORY_LABEL_ANCHOR_DX;

  return Math.max(0, Math.ceil(labelLeftExtent - halfBand + SLANTED_CATEGORY_LABEL_LEFT_PAD));
}

/** Only the first column label can clip on the plot's left edge. */
export function resolveFirstSlantedCategoryLabelLength<
  T extends { id: string; truncatedLabel: string },
>(items: T[], categoryIds: readonly string[]): number {
  const firstId = categoryIds[0];
  if (!firstId) {
    return 0;
  }

  return items.find((item) => item.id === firstId)?.truncatedLabel.length ?? 0;
}

/** Left reserve for vertical diverging center baseline label (x=-4, textAnchor end). */
export function divergingVerticalCenterLabelLeftReserve(centerLabel: string): number {
  const { fontSize } = BAND_CENTER_LABEL;

  return 4 + estimateBandTextWidth(centerLabel, fontSize * 0.55) + 4;
}

const COMPACT_HORIZONTAL_TOP = 16;

export function resolveBandChartPlotMargins(
  base: ChartMargin,
  features: BandChartPlotMarginFeatures,
): ChartMargin {
  const margin = { ...base };

  if (features.orientation === 'vertical') {
    if (features.hasColumnTopValueLabels) {
      margin.top = Math.max(
        margin.top,
        columnTopValueLabelReserve(features.hasDualColumnTopValueLabels ?? false),
      );
    }

    if (features.hasNegativeColumnValueLabels) {
      margin.bottom = Math.max(margin.bottom, negativeColumnValueLabelBottomReserve());
    }

    if (features.hasSlantedCategoryLabels) {
      margin.bottom = Math.max(margin.bottom, slantedCategoryLabelBottomReserve());
    } else if (features.hasCategorySublabels) {
      margin.bottom = Math.max(margin.bottom, categorySublabelBottomReserve());
    }

    if (features.verticalCenterLabelLeftReserve != null) {
      margin.left = Math.max(margin.left, features.verticalCenterLabelLeftReserve);
    }

    return margin;
  }

  if (features.hasReferenceLineLabels) {
    margin.top = Math.max(
      margin.top,
      referenceLineLabelTopReserve(features.hasReferenceLineSublabels ?? false),
    );
  } else if (features.hasValueBaselineLabel || features.hasCenterLabel) {
    margin.top = Math.max(margin.top, valueBaselineLabelTopReserve());
  } else {
    margin.top = Math.min(margin.top, COMPACT_HORIZONTAL_TOP);
  }

  if (features.hasContextBarEndLabels) {
    margin.right = Math.max(margin.right, barEndValueLabelRightReserve(true));
  } else if (features.hasDualBarEndValueLabels) {
    margin.right = Math.max(margin.right, barEndValueLabelRightReserve(true));
  } else if (features.hasBarEndValueLabels) {
    margin.right = Math.max(margin.right, barEndValueLabelRightReserve(false));
  }

  return margin;
}

export function resolveDivergingValueLabelStyle(
  orientation: ResolvedBandChartOrientation,
  isPositive: boolean,
  geometry: {
    x: number;
    y: number;
    width: number;
    height: number;
    bandwidth: number;
  },
): {
  x: number;
  y: number;
  textAnchor: 'start' | 'middle' | 'end';
  dominantBaseline: 'auto' | 'middle' | 'hanging';
} {
  const { horizontal, vertical } = BAND_VALUE_LABEL_TYPOGRAPHY;

  if (orientation === 'horizontal') {
    const centerY = geometry.y + geometry.bandwidth / 2;

    return isPositive
      ? {
          x: geometry.x + geometry.width + horizontal.endGap,
          y: centerY,
          textAnchor: 'start',
          dominantBaseline: 'middle',
        }
      : {
          x: geometry.x - horizontal.endGap,
          y: centerY,
          textAnchor: 'end',
          dominantBaseline: 'middle',
        };
  }

  const centerX = geometry.x + geometry.bandwidth / 2;

  return isPositive
    ? {
        x: centerX,
        y: geometry.y - vertical.topGap,
        textAnchor: 'middle',
        dominantBaseline: 'auto',
      }
    : {
        x: centerX,
        y: geometry.y + geometry.height + vertical.topGap,
        textAnchor: 'middle',
        dominantBaseline: 'hanging',
      };
}

export function rankedBarPlotMarginFeatures(
  orientation: ResolvedBandChartOrientation,
  options: { showsValueBaselineLabel?: boolean } = {},
): BandChartPlotMarginFeatures {
  return {
    orientation,
    hasBarEndValueLabels: orientation === 'horizontal',
    hasColumnTopValueLabels: orientation === 'vertical',
    hasSlantedCategoryLabels: orientation === 'vertical',
    hasValueBaselineLabel: orientation === 'horizontal' && Boolean(options.showsValueBaselineLabel),
  };
}

/**
 * Ranked plot margins. Horizontal uses reserved name/value columns;
 * vertical uses the compact column layout.
 */
export function resolveRankedBarPlotMargin(
  resolvedOrientation: ResolvedBandChartOrientation,
  {
    margin,
    showsValueBaselineLabel = false,
    hasReferenceLineLabels = false,
    hasReferenceLineSublabels = false,
    center = false,
    centerLabel,
  }: {
    margin?: ChartMargin;
    showsValueBaselineLabel?: boolean;
    hasReferenceLineLabels?: boolean;
    hasReferenceLineSublabels?: boolean;
    /** Center baseline — negative labels use the scale inset. */
    center?: boolean;
    /** Vertical zero tick, reserved west of the plot. */
    centerLabel?: string;
  } = {},
): ChartMargin {
  const features = rankedBarPlotMarginFeatures(resolvedOrientation, {
    showsValueBaselineLabel,
  });

  if (margin) {
    return resolveBandChartPlotMargins(margin, {
      ...features,
      hasReferenceLineLabels,
      hasReferenceLineSublabels,
      ...(center && centerLabel
        ? {
            verticalCenterLabelLeftReserve: divergingVerticalCenterLabelLeftReserve(centerLabel),
          }
        : {}),
    });
  }

  if (resolvedOrientation === 'horizontal') {
    return resolveRankedBarHorizontalPlotMargin({
      showsValueBaselineLabel,
      hasReferenceLineLabels,
      hasReferenceLineSublabels,
      center,
    });
  }

  return resolveBandChartPlotMargins(RANKED_BAR_VERTICAL_MARGIN, {
    ...features,
    hasReferenceLineLabels,
    hasReferenceLineSublabels,
    ...(center && centerLabel
      ? {
          verticalCenterLabelLeftReserve: divergingVerticalCenterLabelLeftReserve(centerLabel),
        }
      : {}),
  });
}

export function rankedBarValueLabelReserveFeatures(
  orientation: ResolvedBandChartOrientation,
  items: Array<{ sublabel?: string }>,
): Pick<
  BandChartPlotMarginFeatures,
  | 'hasColumnTopValueLabels'
  | 'hasDualColumnTopValueLabels'
  | 'hasBarEndValueLabels'
  | 'hasDualBarEndValueLabels'
  | 'hasCategorySublabels'
  | 'hasSlantedCategoryLabels'
> {
  const hasCategorySublabels = items.some((item) => Boolean(item.sublabel));

  if (orientation === 'vertical') {
    return {
      hasColumnTopValueLabels: true,
      hasDualColumnTopValueLabels: true,
      hasSlantedCategoryLabels: true,
    };
  }

  return {
    hasBarEndValueLabels: true,
    hasDualBarEndValueLabels: true,
    hasCategorySublabels,
  };
}

/**
 * Whether a horizontal zero-baseline chart should render the zero tick above the axis.
 * A reference line at zero replaces that tick.
 */
export function showsRankedValueBaselineLabel(
  valueDomainMin: number,
  referenceLines?: Array<{ value: number }>,
): boolean {
  if (valueDomainMin !== 0) {
    return false;
  }

  return !(referenceLines?.some((referenceLine) => Math.abs(referenceLine.value) <= 1e-9) ?? false);
}

export function contextBarPlotMarginFeatures(
  orientation: ResolvedBandChartOrientation,
  items: Array<{ sublabel?: string }>,
): BandChartPlotMarginFeatures {
  return {
    orientation,
    hasContextBarEndLabels: orientation === 'horizontal',
    hasColumnTopValueLabels: orientation === 'vertical',
    hasDualColumnTopValueLabels: orientation === 'vertical',
    hasSlantedCategoryLabels: orientation === 'vertical',
    hasCategorySublabels:
      orientation === 'horizontal' && items.some((item) => Boolean(item.sublabel)),
    hasValueBaselineLabel: orientation === 'horizontal',
    ...rankedBarValueLabelReserveFeatures(orientation, items),
  };
}

/** Stacked rows use the same end-label reserve as ranked bars (total at bar end). */
export function stackedBarPlotMarginFeatures(
  orientation: ResolvedBandChartOrientation,
): BandChartPlotMarginFeatures {
  return rankedBarPlotMarginFeatures(orientation);
}

export function resolveHorizontalCenterBaselineLabel<T>(
  centerLabel: string | undefined,
  centerValue: number,
  formatValue: (value: number, item: T) => string,
  sampleItem: T | undefined,
): string | undefined {
  if (centerLabel) {
    return centerLabel;
  }

  if (centerValue === 0 && sampleItem !== undefined) {
    return formatValue(0, sampleItem);
  }

  return undefined;
}
