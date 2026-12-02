import { rankedBarCategoryLabelTextMaxWidth } from '@/lib/playfair/charts/band/shared/bandChartLabelReserve';
import {
  BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
  BAND_CHART_SLANTED_CATEGORY_LABEL_MAX_LENGTH,
  BAND_CHART_SUBLABEL_CHARACTER_WIDTH,
} from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import { measureCategoryLabelWidth } from '@/lib/playfair/charts/band/shared/measureCategoryLabelWidth';
import type { BandChartRowBase } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import {
  adaptiveLabelMaxLength,
  truncateLabel,
  wrapTextToWidth,
} from '@/lib/playfair/charts/shared/layout/chartLayout';

export type BandChartCategoryLabelLayout = 'end' | 'slanted';

type BandChartRowInput = BandChartRowBase;

export type PreparedBandChartRow<T extends BandChartRowInput> = T & {
  /** Joined lines — a11y / interaction / single-line axis fallback. */
  truncatedLabel: string;
  /** Horizontal paint lines for `<tspan>` wrapping (length 1 when unwrapped). */
  truncatedLabelLines: string[];
  truncatedSublabel?: string;
};

type PrepareBandChartRowsInput<T extends BandChartRowInput> = {
  items: T[];
  orientation: ResolvedBandChartOrientation;
  labelMaxLength?: number;
  /**
   * Horizontal category-tick wrap cap. Default 1 (single-line ellipsis).
   * Forced to 1 when the row has a sublabel (dual-text path owns line 2).
   */
  labelMaxLines?: number;
  categoryAxisSize: number;
  categoryLabelLayout?: BandChartCategoryLabelLayout;
};

export function resolveDefaultCategoryLabelLayout(
  orientation: ResolvedBandChartOrientation,
): BandChartCategoryLabelLayout | undefined {
  return orientation === 'vertical' ? 'slanted' : undefined;
}

export function prepareBandChartRows<T extends BandChartRowInput>({
  items,
  orientation,
  labelMaxLength = BAND_CHART_DEFAULT_LABEL_MAX_LENGTH,
  labelMaxLines = 1,
  categoryAxisSize,
  categoryLabelLayout,
}: PrepareBandChartRowsInput<T>): PreparedBandChartRow<T>[] {
  const resolvedLayout =
    categoryLabelLayout ?? resolveDefaultCategoryLabelLayout(orientation) ?? 'end';

  const horizontalTextMaxWidth = rankedBarCategoryLabelTextMaxWidth(categoryAxisSize);

  const verticalCharBudget =
    resolvedLayout === 'slanted' ? BAND_CHART_SLANTED_CATEGORY_LABEL_MAX_LENGTH : labelMaxLength;

  const sublabelBudget =
    orientation === 'vertical' && resolvedLayout === 'slanted'
      ? 0
      : orientation === 'horizontal'
        ? adaptiveLabelMaxLength(
            categoryAxisSize,
            BAND_CHART_SUBLABEL_CHARACTER_WIDTH,
            labelMaxLength,
          )
        : Math.max(8, labelMaxLength - 4);

  return items.map((item) => {
    const slantedLabel =
      orientation === 'vertical' && resolvedLayout === 'slanted' && item.sublabel
        ? `${item.label} · ${item.sublabel}`
        : item.label;

    let truncatedLabelLines: string[];
    let truncatedLabel: string;

    if (orientation === 'horizontal') {
      // Sublabel already uses a second <text>; keep the primary on one line.
      const linesCap = item.sublabel ? 1 : labelMaxLines;
      truncatedLabelLines = wrapTextToWidth(slantedLabel, {
        maxWidthPx: horizontalTextMaxWidth,
        maxLines: linesCap,
        measureWidth: measureCategoryLabelWidth,
      });
      truncatedLabel = truncatedLabelLines.join(' ');
    } else {
      truncatedLabel = truncateLabel(slantedLabel, verticalCharBudget);
      truncatedLabelLines = [truncatedLabel];
    }

    return {
      ...item,
      truncatedLabel,
      truncatedLabelLines,
      truncatedSublabel:
        item.sublabel && sublabelBudget > 0
          ? truncateLabel(item.sublabel, sublabelBudget)
          : undefined,
    };
  });
}
