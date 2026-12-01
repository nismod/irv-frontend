import { useMemo } from 'react';

import { useBrushChartScales } from '@/lib/playfair/charts/brush/shared/hooks/useBrushChartScales';
import { CHART_HEIGHT, CHART_MARGIN } from '@/lib/playfair/charts/brush/shared/layout';
import { ChartViewport } from '@/lib/playfair/charts/shared/viewport/ChartViewport';

import {
  dataYearsFromPoints,
  resolveSnapTargets,
  resolveYearList,
  type BrushChartPoint,
  type BrushGuideMode,
  type BrushSnapMode,
} from '../shared/utils/years';
import type { YearSelectionMode } from '../shared/yearSelectionParsing';
import { NumericAreaBrushChartFrame } from './frame/NumericAreaBrushChartFrame';
import { RangeYearBrushSelection } from './selection/RangeYearBrushSelection';
import { SingleYearBrushSelection } from './selection/SingleYearBrushSelection';

export type { BrushChartPoint as NumericAreaBrushPoint };

type NumericAreaBrushChartProps = {
  data: BrushChartPoint[];
  catalogYears?: number[];
  snapTo?: BrushSnapMode;
  guideTo?: BrushGuideMode;
  showGuides?: boolean;
  connectGaps?: boolean;
  fullRange: [number, number];
  mode: YearSelectionMode;
  singleYear: number;
  range: [number, number];
  onSingleYearChange: (year: number) => void;
  onRangeChange: (range: [number, number]) => void;
  valueLabel?: string;
  formatValue?: (value: number) => string;
  formatYValue?: (value: number) => string;
};

type NumericAreaBrushChartContentProps = NumericAreaBrushChartProps & {
  width: number;
};

function NumericAreaBrushChartContent({
  width,
  data,
  catalogYears,
  snapTo,
  guideTo,
  showGuides = true,
  connectGaps = false,
  fullRange,
  mode,
  singleYear,
  range,
  onSingleYearChange,
  onRangeChange,
  valueLabel = 'Value',
  formatValue = (value) => String(value),
  formatYValue = (value) => String(Math.round(value)),
}: NumericAreaBrushChartContentProps) {
  const innerWidth = Math.max(0, width - CHART_MARGIN.left - CHART_MARGIN.right);
  const innerHeight = CHART_HEIGHT - CHART_MARGIN.top - CHART_MARGIN.bottom;

  const { xScale, yScale } = useBrushChartScales(data, fullRange, innerWidth, innerHeight);

  const dataYears = useMemo(() => dataYearsFromPoints(data), [data]);
  const resolvedSnapTo: BrushSnapMode = snapTo ?? (catalogYears?.length ? 'catalog' : 'data');
  const resolvedGuideTo: BrushGuideMode = guideTo ?? (catalogYears?.length ? 'catalog' : 'data');
  const snapTargets = useMemo(
    () =>
      resolveSnapTargets({
        snapTo: resolvedSnapTo,
        catalogYears,
        dataYears,
      }),
    [resolvedSnapTo, catalogYears, dataYears],
  );
  const guideYears = useMemo(
    () =>
      resolveYearList({
        source: resolvedGuideTo,
        catalogYears,
        dataYears,
      }),
    [resolvedGuideTo, catalogYears, dataYears],
  );

  return (
    <NumericAreaBrushChartFrame
      data={data}
      guideYears={guideYears}
      showGuides={showGuides}
      connectGaps={connectGaps}
      valueLabel={valueLabel}
      formatYTick={formatYValue}
      innerHeight={innerHeight}
      xScale={xScale}
      yScale={yScale}
    >
      {mode === 'single' ? (
        <SingleYearBrushSelection
          selectedYear={singleYear}
          innerWidth={innerWidth}
          innerHeight={innerHeight}
          xScale={xScale}
          snapTargets={snapTargets}
          fullRange={fullRange}
          formatValue={formatValue}
          onYearCommit={onSingleYearChange}
        />
      ) : (
        <RangeYearBrushSelection
          selectedRange={range}
          fullRange={fullRange}
          innerWidth={innerWidth}
          innerHeight={innerHeight}
          xScale={xScale}
          yScale={yScale}
          snapTargets={snapTargets}
          formatValue={formatValue}
          onRangeCommit={onRangeChange}
        />
      )}
    </NumericAreaBrushChartFrame>
  );
}

/**
 * Controlled area brush chart for year selection. Mode and selection values
 * live in the caller (typically YearBrushChartWidget or a pawehe session wrapper).
 */
export function NumericAreaBrushChart(props: NumericAreaBrushChartProps) {
  return (
    <ChartViewport>
      {(params) => <NumericAreaBrushChartContent width={params.width} {...props} />}
    </ChartViewport>
  );
}
