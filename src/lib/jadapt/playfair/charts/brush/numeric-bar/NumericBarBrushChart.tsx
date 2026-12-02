import { useMemo } from 'react';

import { useBarBrushChartScales } from '@/lib/playfair/charts/brush/shared/hooks/useBarBrushChartScales';
import { CHART_HEIGHT, CHART_MARGIN } from '@/lib/playfair/charts/brush/shared/layout';
import { ChartViewport } from '@/lib/playfair/charts/shared/viewport/ChartViewport';

import { DEFAULT_BAR_PADDING } from '../shared/utils/bands';
import {
  dataYearsFromPoints,
  resolveSnapTargets,
  type BrushChartPoint,
  type BrushSnapMode,
} from '../shared/utils/years';
import type { YearSelectionMode } from '../shared/yearSelectionParsing';
import { NumericBarBrushChartFrame } from './frame/NumericBarBrushChartFrame';
import { RangeBarBrushSelection } from './selection/RangeBarBrushSelection';
import { SingleBarBrushSelection } from './selection/SingleBarBrushSelection';

export type { BrushChartPoint as NumericBarBrushPoint };

type NumericBarBrushChartProps = {
  data: BrushChartPoint[];
  catalogYears?: number[];
  snapTo?: BrushSnapMode;
  barPadding?: number;
  fullRange: [number, number];
  mode: YearSelectionMode;
  singleYear: number;
  range: [number, number];
  onSingleYearChange: (year: number) => void;
  onRangeChange: (range: [number, number]) => void;
  valueLabel?: string;
  formatValue?: (value: number) => string;
};

type NumericBarBrushChartContentProps = NumericBarBrushChartProps & {
  width: number;
};

function NumericBarBrushChartContent({
  width,
  data,
  catalogYears,
  snapTo,
  barPadding = DEFAULT_BAR_PADDING,
  fullRange,
  mode,
  singleYear,
  range,
  onSingleYearChange,
  onRangeChange,
  valueLabel = 'Value',
  formatValue = (value) => String(value),
}: NumericBarBrushChartContentProps) {
  const innerWidth = Math.max(0, width - CHART_MARGIN.left - CHART_MARGIN.right);
  const innerHeight = CHART_HEIGHT - CHART_MARGIN.top - CHART_MARGIN.bottom;

  const { xScale, yScale, xBand, bandYears } = useBarBrushChartScales({
    data,
    fullRange,
    innerWidth,
    innerHeight,
    barPadding,
  });

  const dataYears = useMemo(() => dataYearsFromPoints(data), [data]);
  const resolvedSnapTo: BrushSnapMode = snapTo ?? (catalogYears?.length ? 'catalog' : 'data');

  const snapTargets = useMemo(
    () =>
      resolveSnapTargets({
        snapTo: resolvedSnapTo,
        catalogYears,
        dataYears,
      }),
    [resolvedSnapTo, catalogYears, dataYears],
  );

  return (
    <NumericBarBrushChartFrame
      data={data}
      valueLabel={valueLabel}
      innerHeight={innerHeight}
      xBand={xBand}
      yScale={yScale}
    >
      {mode === 'single' ? (
        <SingleBarBrushSelection
          selectedYear={singleYear}
          innerWidth={innerWidth}
          innerHeight={innerHeight}
          xBand={xBand}
          bandYears={bandYears}
          formatValue={formatValue}
          onYearCommit={onSingleYearChange}
        />
      ) : (
        <RangeBarBrushSelection
          selectedRange={range}
          fullRange={fullRange}
          innerWidth={innerWidth}
          innerHeight={innerHeight}
          xScale={xScale}
          xBand={xBand}
          bandYears={bandYears}
          yScale={yScale}
          snapTargets={snapTargets}
          formatValue={formatValue}
          onRangeCommit={onRangeChange}
        />
      )}
    </NumericBarBrushChartFrame>
  );
}

/**
 * Controlled bar brush chart for year selection. Mode and selection values
 * live in the caller (typically YearBrushChartWidget or a pawehe session wrapper).
 */
export function NumericBarBrushChart(props: NumericBarBrushChartProps) {
  return (
    <ChartViewport>
      {(params) => <NumericBarBrushChartContent width={params.width} {...props} />}
    </ChartViewport>
  );
}
