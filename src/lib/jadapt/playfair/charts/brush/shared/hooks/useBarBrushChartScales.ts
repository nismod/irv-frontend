import { useMemo } from 'react';

import { createBandScale, resolveBandYears } from '@/lib/playfair/charts/brush/shared/utils/bands';
import type { BrushChartPoint } from '@/lib/playfair/charts/brush/shared/utils/years';
import {
  scaleLinear,
  type ScaleBand,
  type ScaleLinear,
} from '@/lib/playfair/charts/shared/visxComposedExports';

export function useBarBrushChartScales({
  data,
  fullRange,
  innerWidth,
  innerHeight,
  barPadding,
}: {
  data: BrushChartPoint[];
  fullRange: [number, number];
  innerWidth: number;
  innerHeight: number;
  barPadding: number;
}): {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  xBand: ScaleBand<string>;
  bandYears: number[];
} {
  const bandYears = useMemo(() => resolveBandYears(fullRange), [fullRange]);

  const xBand = useMemo(
    () => createBandScale(bandYears, innerWidth, barPadding),
    [bandYears, barPadding, innerWidth],
  );

  const xScale = useMemo(
    () => scaleLinear<number>().domain(fullRange).range([0, innerWidth]),
    [fullRange, innerWidth],
  );

  const yMax = useMemo(() => Math.max(1, ...data.map((point) => point.y ?? 0)), [data]);

  const yScale = useMemo(
    () => scaleLinear<number>().domain([0, yMax]).range([innerHeight, 0]),
    [innerHeight, yMax],
  );

  return {
    xScale,
    yScale,
    xBand,
    bandYears,
  };
}
