import { useMemo } from 'react';

import type { BrushChartPoint } from '@/lib/playfair/charts/brush/shared/utils/years';
import { scaleLinear, type ScaleLinear } from '@/lib/playfair/charts/shared/visxComposedExports';

export function useBrushChartScales(
  data: BrushChartPoint[],
  fullRange: [number, number],
  innerWidth: number,
  innerHeight: number,
): {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
} {
  const xScale = useMemo(
    () => scaleLinear<number>().domain(fullRange).range([0, innerWidth]),
    [fullRange, innerWidth],
  );

  const yMax = useMemo(() => {
    const finiteValues = data
      .map((point) => point.y)
      .filter((value): value is number => value !== null && Number.isFinite(value));
    return Math.max(1, ...(finiteValues.length > 0 ? finiteValues : [0]));
  }, [data]);

  const yScale = useMemo(
    () => scaleLinear<number>().domain([0, yMax]).range([innerHeight, 0]),
    [innerHeight, yMax],
  );

  return { xScale, yScale };
}
