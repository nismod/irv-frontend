import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, type ReactNode } from 'react';

import { Button } from '@/lib/mukhda/components/shadcn/button';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import {
  getYearRangeStepState,
  resolveYearIndex,
  stepYearInOrderedList,
  stepYearRangeInOrderedList,
} from '@/lib/playfair/charts/brush/shared/utils/years';

type YearBrushStepLegendBaseProps = {
  years: number[];
  label?: ReactNode;
  className?: string;
};

type YearBrushStepLegendSingleProps = YearBrushStepLegendBaseProps & {
  mode: 'single';
  selectedYear: number;
  onYearChange: (year: number) => void;
};

type YearBrushStepLegendRangeProps = YearBrushStepLegendBaseProps & {
  mode: 'range';
  selectedRange: [number, number];
  onRangeChange: (range: [number, number]) => void;
};

export type YearBrushStepLegendProps =
  YearBrushStepLegendSingleProps | YearBrushStepLegendRangeProps;

function GuideLineSwatch() {
  return (
    <svg width="28" height="8" aria-hidden className="shrink-0 text-muted-foreground">
      <line
        x1="0"
        y1="4"
        x2="28"
        y2="4"
        stroke="var(--muted-foreground)"
        strokeWidth={1}
        strokeDasharray="2,2"
      />
    </svg>
  );
}

function useOrderedYears(years: number[]) {
  return useMemo(
    () =>
      Array.from(new Set(years.filter((year) => Number.isFinite(year)).map(Math.round))).sort(
        (left, right) => left - right,
      ),
    [years],
  );
}

/**
 * Footer chevron steppers for discrete year lists; pairs with year brush charts.
 */
export function YearBrushStepLegend(props: YearBrushStepLegendProps) {
  const { years, label = 'Available years', className } = props;
  const orderedYears = useOrderedYears(years);

  if (orderedYears.length === 0) {
    return null;
  }

  if (props.mode === 'single') {
    return (
      <SingleYearStepLegend
        orderedYears={orderedYears}
        selectedYear={props.selectedYear}
        onYearChange={props.onYearChange}
        label={label}
        className={className}
      />
    );
  }

  return (
    <RangeYearStepLegend
      orderedYears={orderedYears}
      selectedRange={props.selectedRange}
      onRangeChange={props.onRangeChange}
      label={label}
      className={className}
    />
  );
}

function StepLegendShell({
  label,
  className,
  canStepBack,
  canStepForward,
  onStepBack,
  onStepForward,
  backAriaLabel,
  forwardAriaLabel,
}: {
  label: ReactNode;
  className?: string;
  canStepBack: boolean;
  canStepForward: boolean;
  onStepBack: () => void;
  onStepForward: () => void;
  backAriaLabel: string;
  forwardAriaLabel: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 pt-2 text-xs text-muted-foreground',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <GuideLineSwatch />
        <span className="truncate">{label}</span>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-7"
          aria-label={backAriaLabel}
          disabled={!canStepBack}
          onClick={onStepBack}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-7"
          aria-label={forwardAriaLabel}
          disabled={!canStepForward}
          onClick={onStepForward}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

function SingleYearStepLegend({
  orderedYears,
  selectedYear,
  onYearChange,
  label,
  className,
}: {
  orderedYears: number[];
  selectedYear: number;
  onYearChange: (year: number) => void;
  label: ReactNode;
  className?: string;
}) {
  const currentIndex = useMemo(
    () => resolveYearIndex(orderedYears, selectedYear),
    [orderedYears, selectedYear],
  );
  const canStepBack = currentIndex > 0;
  const canStepForward = currentIndex >= 0 && currentIndex < orderedYears.length - 1;

  return (
    <StepLegendShell
      label={label}
      className={className}
      canStepBack={canStepBack}
      canStepForward={canStepForward}
      backAriaLabel="Previous year"
      forwardAriaLabel="Next year"
      onStepBack={() => onYearChange(stepYearInOrderedList(orderedYears, selectedYear, -1))}
      onStepForward={() => onYearChange(stepYearInOrderedList(orderedYears, selectedYear, 1))}
    />
  );
}

function RangeYearStepLegend({
  orderedYears,
  selectedRange,
  onRangeChange,
  label,
  className,
}: {
  orderedYears: number[];
  selectedRange: [number, number];
  onRangeChange: (range: [number, number]) => void;
  label: ReactNode;
  className?: string;
}) {
  const { canStepBack, canStepForward } = useMemo(
    () => getYearRangeStepState(orderedYears, selectedRange),
    [orderedYears, selectedRange],
  );

  return (
    <StepLegendShell
      label={label}
      className={className}
      canStepBack={canStepBack}
      canStepForward={canStepForward}
      backAriaLabel="Previous year range"
      forwardAriaLabel="Next year range"
      onStepBack={() => onRangeChange(stepYearRangeInOrderedList(orderedYears, selectedRange, -1))}
      onStepForward={() =>
        onRangeChange(stepYearRangeInOrderedList(orderedYears, selectedRange, 1))
      }
    />
  );
}
