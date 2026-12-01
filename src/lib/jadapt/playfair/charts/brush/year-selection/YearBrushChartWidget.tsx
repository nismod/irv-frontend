import { useEffect, useMemo, useRef, type ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { NumericAreaBrushChart } from '@/lib/playfair/charts/brush/numeric-area/NumericAreaBrushChart';
import { NumericBarBrushChart } from '@/lib/playfair/charts/brush/numeric-bar/NumericBarBrushChart';
import { CHART_HEIGHT } from '@/lib/playfair/charts/brush/shared/layout';
import {
  dataYearsFromPoints,
  resolveStepYears,
  type BrushChartPoint,
  type BrushGuideMode,
  type BrushSnapMode,
} from '@/lib/playfair/charts/brush/shared/utils/years';
import type { YearSelectionMode } from '@/lib/playfair/charts/brush/shared/yearSelectionParsing';

import { YearBrushChartShell } from './YearBrushChartShell';
import { YearBrushStepLegend } from './YearBrushStepLegend';

type YearBrushChartWidgetBaseProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  info?: ReactNode;
  data: BrushChartPoint[];
  mode: YearSelectionMode;
  onModeChange: (mode: YearSelectionMode) => void;
  fullRange: [number, number] | null;
  /** Last committed range — used to restore range when switching from single to range mode. */
  rangeSelection: [number, number] | null;
  selectedYearRange: [number, number] | null;
  selectedSingleYear: number | null;
  onSingleYearChange: (year: number) => void;
  onRangeChange: (range: [number, number]) => void;
  valueLabel?: string;
  catalogYears?: number[];
  snapTo?: BrushSnapMode;
  formatValue?: (value: number) => string;
  allowedModes?: YearSelectionMode[];
  singleModeLabel?: ReactNode;
  rangeModeLabel?: ReactNode;
  modeAriaLabel?: string;
  rangeModeDisabled?: boolean;
  emptyState?: ReactNode;
  stepLegendLabel?: ReactNode;
};

export type YearBrushChartWidgetAreaProps = YearBrushChartWidgetBaseProps & {
  variant: 'area';
  guideTo?: BrushGuideMode;
  showGuides?: boolean;
  connectGaps?: boolean;
  formatYValue?: (value: number) => string;
};

export type YearBrushChartWidgetBarProps = YearBrushChartWidgetBaseProps & {
  variant: 'bar';
  barPadding?: number;
};

export type YearBrushChartWidgetProps =
  YearBrushChartWidgetAreaProps | YearBrushChartWidgetBarProps;

type YearBrushChartBodyProps = {
  variant: 'area' | 'bar';
  data: BrushChartPoint[];
  catalogYears?: number[];
  snapTo?: BrushSnapMode;
  fullRange: [number, number];
  mode: YearSelectionMode;
  singleYear: number;
  range: [number, number];
  onSingleYearChange: (year: number) => void;
  onRangeChange: (range: [number, number]) => void;
  valueLabel?: string;
  formatValue?: (value: number) => string;
  stepLegendLabel?: ReactNode;
  guideTo?: BrushGuideMode;
  showGuides?: boolean;
  connectGaps?: boolean;
  formatYValue?: (value: number) => string;
  barPadding?: number;
};

/** Chart, step legend, and variant dispatch — private to the widget export. */
function YearBrushChartBody({
  variant,
  data,
  catalogYears,
  snapTo,
  fullRange,
  mode,
  singleYear,
  range,
  onSingleYearChange,
  onRangeChange,
  valueLabel,
  formatValue,
  stepLegendLabel,
  guideTo,
  showGuides,
  connectGaps,
  formatYValue,
  barPadding,
}: YearBrushChartBodyProps) {
  const dataYears = useMemo(() => dataYearsFromPoints(data), [data]);
  const resolvedSnapTo: BrushSnapMode = snapTo ?? (catalogYears?.length ? 'catalog' : 'data');
  const stepYears = useMemo(
    () =>
      resolveStepYears({
        snapTo: resolvedSnapTo,
        catalogYears,
        dataYears,
        fullRange,
      }),
    [resolvedSnapTo, catalogYears, dataYears, fullRange],
  );

  const chart =
    variant === 'bar' ? (
      <NumericBarBrushChart
        data={data}
        catalogYears={catalogYears}
        snapTo={snapTo}
        barPadding={barPadding}
        fullRange={fullRange}
        mode={mode}
        singleYear={singleYear}
        range={range}
        onSingleYearChange={onSingleYearChange}
        onRangeChange={onRangeChange}
        valueLabel={valueLabel}
        formatValue={formatValue}
      />
    ) : (
      <NumericAreaBrushChart
        data={data}
        catalogYears={catalogYears}
        snapTo={snapTo}
        guideTo={guideTo}
        showGuides={showGuides}
        connectGaps={connectGaps}
        fullRange={fullRange}
        mode={mode}
        singleYear={singleYear}
        range={range}
        onSingleYearChange={onSingleYearChange}
        onRangeChange={onRangeChange}
        valueLabel={valueLabel}
        formatValue={formatValue}
        formatYValue={formatYValue}
      />
    );

  return (
    <div className="flex w-full flex-col gap-(--play-chart-figure-gap)">
      {chart}
      {stepYears.length > 1 ? (
        mode === 'single' ? (
          <YearBrushStepLegend
            mode="single"
            years={stepYears}
            selectedYear={singleYear}
            onYearChange={onSingleYearChange}
            label={stepLegendLabel}
          />
        ) : (
          <YearBrushStepLegend
            mode="range"
            years={stepYears}
            selectedRange={range}
            onRangeChange={onRangeChange}
            label={stepLegendLabel}
          />
        )
      ) : null}
    </div>
  );
}

/**
 * Year brush panel — title, single/range toggle, area or bar chart, and footer
 * steppers. Caller owns selection state and mode; pawehe adds session/URL sync.
 */
export function YearBrushChartWidget(props: YearBrushChartWidgetProps) {
  const {
    title,
    subtitle,
    info,
    data,
    mode,
    onModeChange,
    fullRange,
    rangeSelection,
    selectedYearRange,
    selectedSingleYear,
    onSingleYearChange,
    onRangeChange,
    valueLabel = 'Observations',
    catalogYears,
    snapTo,
    formatValue = (year) => String(year),
    allowedModes,
    singleModeLabel,
    rangeModeLabel,
    modeAriaLabel,
    rangeModeDisabled,
    emptyState,
    stepLegendLabel,
  } = props;

  const savedRangeRef = useRef<[number, number] | null>(rangeSelection);

  useEffect(() => {
    if (!rangeSelection) {
      return;
    }

    savedRangeRef.current = rangeSelection;
  }, [rangeSelection]);

  const hasChartData = Boolean(
    fullRange &&
    data.length > 0 &&
    (mode === 'single' ? selectedSingleYear !== null : selectedYearRange !== null),
  );

  const handleModeChange = (nextMode: YearSelectionMode) => {
    if (!fullRange || nextMode === mode) {
      return;
    }

    if (nextMode === 'single') {
      onSingleYearChange(selectedSingleYear ?? rangeSelection?.[0] ?? fullRange[0]);
    } else {
      const restoredRange = savedRangeRef.current ?? fullRange;
      onRangeChange(restoredRange[0] === restoredRange[1] ? fullRange : restoredRange);
    }

    onModeChange(nextMode);
  };

  return (
    <YearBrushChartShell
      title={title}
      subtitle={subtitle}
      info={info}
      mode={mode}
      onModeChange={handleModeChange}
      allowedModes={allowedModes}
      singleModeLabel={singleModeLabel}
      rangeModeLabel={rangeModeLabel}
      modeAriaLabel={modeAriaLabel}
      rangeModeDisabled={rangeModeDisabled}
    >
      {hasChartData && fullRange && selectedSingleYear !== null && selectedYearRange ? (
        <YearBrushChartBody
          variant={props.variant}
          data={data}
          catalogYears={catalogYears}
          snapTo={snapTo}
          fullRange={fullRange}
          mode={mode}
          singleYear={selectedSingleYear}
          range={selectedYearRange}
          onSingleYearChange={onSingleYearChange}
          onRangeChange={onRangeChange}
          valueLabel={valueLabel}
          formatValue={formatValue}
          stepLegendLabel={stepLegendLabel}
          guideTo={props.variant === 'area' ? props.guideTo : undefined}
          showGuides={props.variant === 'area' ? props.showGuides : undefined}
          connectGaps={props.variant === 'area' ? props.connectGaps : undefined}
          formatYValue={props.variant === 'area' ? props.formatYValue : undefined}
          barPadding={props.variant === 'bar' ? props.barPadding : undefined}
        />
      ) : (
        <div className="flex items-center justify-center" style={{ height: CHART_HEIGHT }}>
          <TypeText as="p" step="body" emphasis="muted">
            {emptyState ?? 'Year data will appear here once the dataset is available.'}
          </TypeText>
        </div>
      )}
    </YearBrushChartShell>
  );
}
