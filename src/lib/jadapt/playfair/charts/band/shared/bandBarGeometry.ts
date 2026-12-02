import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { BandChartScales } from '@/lib/playfair/charts/band/shared/useBandChartScales';

export type BarRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * Expand a mark rect so a centered SVG stroke of `strokeWidth` sits entirely
 * outside the original bounds (selection / highlight chrome).
 */
export function outsetRect(rect: BarRect, strokeWidth: number): BarRect {
  const half = strokeWidth / 2;
  return {
    x: rect.x - half,
    y: rect.y - half,
    width: rect.width + strokeWidth,
    height: rect.height + strokeWidth,
  };
}

export function rankedBarRectProps(
  orientation: ResolvedBandChartOrientation,
  scales: BandChartScales,
  categoryId: string,
  value: number,
): BarRect {
  const categoryPosition = scales.categoryScale(categoryId) ?? 0;
  const valueBaseline = scales.valueScale(0);
  const valuePosition = scales.valueScale(value);

  if (orientation === 'horizontal') {
    return {
      x: Math.min(valueBaseline, valuePosition),
      y: categoryPosition,
      width: Math.max(0, Math.abs(valuePosition - valueBaseline)),
      height: scales.bandwidth,
    };
  }

  const barTop = Math.min(valueBaseline, valuePosition);
  return {
    x: categoryPosition,
    y: barTop,
    width: scales.bandwidth,
    height: Math.max(0, Math.abs(valueBaseline - valuePosition)),
  };
}

export function contextBarRects(
  orientation: ResolvedBandChartOrientation,
  scales: BandChartScales,
  categoryId: string,
  value: number,
  contextValue: number,
): { track: BarRect; fill: BarRect } {
  const categoryPosition = scales.categoryScale(categoryId) ?? 0;
  const valueBaseline = scales.valueScale(0);
  const contextPosition = scales.valueScale(contextValue);
  const cappedValue = Math.min(value, contextValue);
  const fillPosition = scales.valueScale(cappedValue);

  if (orientation === 'horizontal') {
    const trackWidth = Math.max(0, contextPosition - valueBaseline);
    const fillWidth = Math.min(trackWidth, Math.max(0, fillPosition - valueBaseline));

    return {
      track: {
        x: valueBaseline,
        y: categoryPosition,
        width: trackWidth,
        height: scales.bandwidth,
      },
      fill: {
        x: valueBaseline,
        y: categoryPosition,
        width: fillWidth,
        height: scales.bandwidth,
      },
    };
  }

  const trackTop = Math.min(valueBaseline, contextPosition);
  const trackHeight = Math.max(0, Math.abs(valueBaseline - contextPosition));
  const fillTop = Math.min(valueBaseline, fillPosition);
  const fillHeight = Math.max(0, Math.abs(valueBaseline - fillPosition));

  return {
    track: {
      x: categoryPosition,
      y: trackTop,
      width: scales.bandwidth,
      height: trackHeight,
    },
    fill: {
      x: categoryPosition,
      y: fillTop,
      width: scales.bandwidth,
      height: fillHeight,
    },
  };
}

export type StackedBarSegmentInput = {
  id: string;
  value: number | null;
};

/** Sum of positive segment values. Null and non-positive contribute nothing. */
export function stackedBarRowTotal(segments: StackedBarSegmentInput[]) {
  return segments.reduce((sum, segment) => {
    const value = segment.value;
    return sum + (value != null && value > 0 ? value : 0);
  }, 0);
}

/**
 * Outer outline rect for a stacked row — total of positive segments as one bar.
 * Used for post-axis selection chrome (not per-segment strokes).
 */
export function stackedBarOuterRect(
  orientation: ResolvedBandChartOrientation,
  scales: BandChartScales,
  categoryId: string,
  segments: StackedBarSegmentInput[],
): BarRect | null {
  const total = stackedBarRowTotal(segments);
  if (total <= 0) {
    return null;
  }
  return rankedBarRectProps(orientation, scales, categoryId, total);
}

/** Cumulative segment rects — horizontal segments extend right; vertical segments stack from zero. */
export function stackedBarSegmentRects(
  orientation: ResolvedBandChartOrientation,
  scales: BandChartScales,
  categoryId: string,
  segments: StackedBarSegmentInput[],
): Array<{ segmentId: string; rect: BarRect }> {
  const categoryPosition = scales.categoryScale(categoryId) ?? 0;
  const visibleSegments = segments.filter(
    (segment): segment is { id: string; value: number } =>
      segment.value != null && segment.value > 0,
  );
  let cumulativeValue = 0;
  const results: Array<{ segmentId: string; rect: BarRect }> = [];

  for (const segment of visibleSegments) {
    const segmentEnd = cumulativeValue + segment.value;
    const startPosition = scales.valueScale(cumulativeValue);
    const endPosition = scales.valueScale(segmentEnd);

    if (orientation === 'horizontal') {
      results.push({
        segmentId: segment.id,
        rect: {
          x: Math.min(startPosition, endPosition),
          y: categoryPosition,
          width: Math.max(0, Math.abs(endPosition - startPosition)),
          height: scales.bandwidth,
        },
      });
    } else {
      results.push({
        segmentId: segment.id,
        rect: {
          x: categoryPosition,
          y: Math.min(startPosition, endPosition),
          width: scales.bandwidth,
          height: Math.max(0, Math.abs(endPosition - startPosition)),
        },
      });
    }

    cumulativeValue = segmentEnd;
  }

  return results;
}

export const DIVERGING_CENTER_LINE_GAP = 1;

export function divergingBarRectProps(
  orientation: ResolvedBandChartOrientation,
  scales: BandChartScales,
  categoryId: string,
  value: number,
  centerValue: number,
): BarRect {
  const categoryPosition = scales.categoryScale(categoryId) ?? 0;
  const centerPosition = scales.valueScale(centerValue);
  const valuePosition = scales.valueScale(value);
  const isPositive = value >= centerValue;
  const gap = DIVERGING_CENTER_LINE_GAP;

  if (orientation === 'horizontal') {
    const x = isPositive ? centerPosition + gap : valuePosition;
    const width = Math.max(
      1,
      isPositive ? valuePosition - centerPosition - gap : centerPosition - valuePosition - gap,
    );

    return {
      x,
      y: categoryPosition,
      width,
      height: scales.bandwidth,
    };
  }

  const y = isPositive ? valuePosition : centerPosition + gap;
  const height = Math.max(
    1,
    isPositive ? centerPosition - valuePosition - gap : valuePosition - centerPosition - gap,
  );

  return {
    x: categoryPosition,
    y,
    width: scales.bandwidth,
    height,
  };
}
