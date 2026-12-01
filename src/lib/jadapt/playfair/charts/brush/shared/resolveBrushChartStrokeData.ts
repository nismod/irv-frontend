/**
 * Gap handling for brush area strokes — keeps the area chart free of a
 * YearSeries dependency until that kit is ported.
 */

export type BrushChartStrokePoint = {
  x: number;
  y: number | null;
};

export type BrushChartStrokeData = {
  strokePoints: BrushChartStrokePoint[];
  defined?: (point: BrushChartStrokePoint) => boolean;
};

function isDefinedBrushChartPoint(point: BrushChartStrokePoint): point is {
  x: number;
  y: number;
} {
  return point.y !== null && Number.isFinite(point.y);
}

/**
 * When `connectGaps` is true, drop null ys so the area path bridges calendar
 * holes. Otherwise keep nulls and pass a `defined` predicate to the path.
 */
export function resolveBrushChartStrokeData(
  data: BrushChartStrokePoint[],
  connectGaps: boolean,
): BrushChartStrokeData {
  if (connectGaps) {
    return {
      strokePoints: data.filter(isDefinedBrushChartPoint),
    };
  }

  return {
    strokePoints: data,
    defined: isDefinedBrushChartPoint,
  };
}
