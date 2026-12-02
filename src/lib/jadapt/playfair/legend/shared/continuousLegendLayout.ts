/** Pure layout math for continuous color legend SVG geometry. */

import { TYPE_DATA_SIZE_PX } from '@/lib/mukhda/utils/typography/typeDataSizePx';

/** Adornment beside a continuous ramp — label required; color optional. */
export type ContinuousLegendAdornmentItem = {
  label: string;
  color?: string;
};

export type ContinuousLegendLayoutInput = {
  height: number;
  leadingItems: readonly ContinuousLegendAdornmentItem[];
  trailingItems: readonly ContinuousLegendAdornmentItem[];
  /** Default bar width when barWidth budget is not set. */
  width: number;
  /** Measured full-bleed width from a host container. */
  barWidth?: number;
  fontSize?: number;
};

export type ContinuousLegendLayout = {
  barWidth: number;
  colorBarX: number;
  itemGap: number;
  itemSize: number;
  marginLeft: number;
  marginRight: number;
  svgWidth: number;
};

function getItemBlockWidth(itemCount: number, itemSize: number, gap: number) {
  if (itemCount === 0) {
    return 0;
  }

  return itemCount * itemSize + (itemCount - 1) * gap;
}

function estimateLabelInset(labels: string[], fontSize: number, itemSize: number) {
  if (labels.length === 0) {
    return 0;
  }

  const widestLabelWidth = Math.max(...labels.map((label) => label.length * fontSize * 0.6));
  // Approximate half-width of the widest label for SVG text anchoring.

  return Math.max(0, widestLabelWidth / 2 - itemSize / 2);
}

/** Resolves SVG dimensions for the gradient bar and optional leading/trailing swatches. */
export function resolveContinuousLegendLayout(
  input: ContinuousLegendLayoutInput,
): ContinuousLegendLayout {
  const fontSize = input.fontSize ?? TYPE_DATA_SIZE_PX;
  const itemGap = 15;
  const itemSize = input.height;
  const marginLeft = estimateLabelInset(
    input.leadingItems.map((item) => item.label),
    fontSize,
    itemSize,
  );
  const marginRight = estimateLabelInset(
    input.trailingItems.map((item) => item.label),
    fontSize,
    itemSize,
  );
  const leadingWidth = getItemBlockWidth(input.leadingItems.length, itemSize, itemGap);
  const trailingWidth = getItemBlockWidth(input.trailingItems.length, itemSize, itemGap);
  const leadingOffset = input.leadingItems.length > 0 ? leadingWidth + itemGap : 0;
  const trailingOffset = input.trailingItems.length > 0 ? itemGap + trailingWidth : 0;
  const adornmentWidth = marginLeft + leadingOffset + trailingOffset + marginRight;
  const barWidth =
    input.barWidth != null
      ? Math.max(0, input.barWidth - adornmentWidth)
      : input.width - adornmentWidth;
  const colorBarX = marginLeft + leadingOffset;
  const svgWidth = colorBarX + barWidth + trailingOffset + marginRight;

  return {
    barWidth,
    colorBarX,
    itemGap,
    itemSize,
    marginLeft,
    marginRight,
    svgWidth,
  };
}
