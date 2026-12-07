export type BrushChartPoint = {
  x: number;
  y: number | null;
};

export type BrushYearSource = 'catalog' | 'data';
/** Nearest whole year via Math.round — not catalog/data lists, not sub-year precision. */
export type BrushSnapMode = BrushYearSource | 'annual';
export type BrushGuideMode = BrushYearSource | 'none';

export function uniqueSortedYears(values: number[]) {
  return Array.from(new Set(values)).sort((left, right) => left - right);
}

export function dataYearsFromPoints(data: BrushChartPoint[]) {
  return uniqueSortedYears(data.map((point) => point.x));
}

export function resolveYearList({
  source,
  catalogYears,
  dataYears,
}: {
  source: BrushYearSource | 'none';
  catalogYears?: number[];
  dataYears: number[];
}) {
  if (source === 'none') {
    return [];
  }

  if (source === 'catalog' && catalogYears && catalogYears.length > 0) {
    return uniqueSortedYears(catalogYears);
  }

  return dataYears;
}

export function resolveSnapTargets({
  snapTo,
  catalogYears,
  dataYears,
}: {
  snapTo: BrushSnapMode;
  catalogYears?: number[];
  dataYears: number[];
}) {
  if (snapTo === 'annual') {
    return null;
  }

  return resolveYearList({
    source: snapTo,
    catalogYears,
    dataYears,
  });
}

export function nearestSnapYear(value: number, years: number[]) {
  return years.reduce((best, year) =>
    Math.abs(year - value) < Math.abs(best - value) ? year : best,
  );
}

/** Index of year in a sorted list, snapping to the nearest entry when absent. */
export function resolveYearIndex(years: number[], year: number) {
  if (years.length === 0) {
    return -1;
  }

  const exactIndex = years.indexOf(year);
  if (exactIndex >= 0) {
    return exactIndex;
  }

  return years.indexOf(nearestSnapYear(year, years));
}

/** Steps one position through an ordered year list, clamped at the ends. */
export function stepYearInOrderedList(years: number[], currentYear: number, direction: -1 | 1) {
  if (years.length === 0) {
    return currentYear;
  }

  const index = Math.max(0, resolveYearIndex(years, currentYear));
  const nextIndex = Math.min(years.length - 1, Math.max(0, index + direction));

  return years[nextIndex] as number;
}

/** Shifts a year range by one catalog step while preserving index span. */
export function stepYearRangeInOrderedList(
  years: number[],
  range: [number, number],
  direction: -1 | 1,
): [number, number] {
  if (years.length === 0) {
    return range;
  }

  const low = Math.min(range[0], range[1]);
  const high = Math.max(range[0], range[1]);
  let startIndex = Math.max(0, resolveYearIndex(years, low));
  let endIndex = Math.max(0, resolveYearIndex(years, high));

  if (endIndex < startIndex) {
    [startIndex, endIndex] = [endIndex, startIndex];
  }

  const span = endIndex - startIndex;
  const nextStartIndex = Math.min(years.length - 1 - span, Math.max(0, startIndex + direction));
  const nextEndIndex = nextStartIndex + span;

  return [years[nextStartIndex] as number, years[nextEndIndex] as number];
}

export function getYearRangeStepState(years: number[], range: [number, number]) {
  if (years.length === 0) {
    return { canStepBack: false, canStepForward: false };
  }

  const low = Math.min(range[0], range[1]);
  const high = Math.max(range[0], range[1]);
  let startIndex = Math.max(0, resolveYearIndex(years, low));
  let endIndex = Math.max(0, resolveYearIndex(years, high));

  if (endIndex < startIndex) {
    [startIndex, endIndex] = [endIndex, startIndex];
  }

  return {
    canStepBack: startIndex > 0,
    canStepForward: endIndex < years.length - 1,
  };
}

export function resolveStepYears({
  snapTo,
  catalogYears,
  dataYears,
  fullRange,
}: {
  snapTo: BrushSnapMode;
  catalogYears?: number[];
  dataYears: number[];
  fullRange: [number, number] | null;
}) {
  const snapTargets = resolveSnapTargets({
    snapTo,
    catalogYears,
    dataYears,
  });

  if (snapTargets?.length) {
    return snapTargets;
  }

  if (catalogYears?.length) {
    return uniqueSortedYears(catalogYears);
  }

  if (dataYears.length > 0) {
    return dataYears;
  }

  if (!fullRange) {
    return [];
  }

  return Array.from(
    { length: fullRange[1] - fullRange[0] + 1 },
    (_, index) => fullRange[0] + index,
  );
}

function clamp(value: number, fullRange: [number, number]) {
  return Math.max(fullRange[0], Math.min(fullRange[1], value));
}

export function snapBrushValue({
  value,
  snapTargets,
  fullRange,
}: {
  value: number;
  snapTargets: number[] | null;
  fullRange: [number, number];
}) {
  const snapped = snapTargets?.length ? nearestSnapYear(value, snapTargets) : Math.round(value);

  return clamp(snapped, fullRange);
}

export function snapBrushRange({
  rawStart,
  rawEnd,
  snapTargets,
  fullRange,
}: {
  rawStart: number;
  rawEnd: number;
  snapTargets: number[] | null;
  fullRange: [number, number];
}): [number, number] {
  const low = Math.min(rawStart, rawEnd);
  const high = Math.max(rawStart, rawEnd);

  let start = snapBrushValue({ value: low, snapTargets, fullRange });
  let end = snapBrushValue({ value: high, snapTargets, fullRange });

  if (end < start) {
    [start, end] = [end, start];
  }

  if (end <= start) {
    if (snapTargets?.length) {
      end = snapTargets.find((year) => year > start) ?? start;
    } else {
      end = Math.min(fullRange[1], start + 1);
    }
  }

  return [start, end];
}

export function isRangeSelection(range: [number, number]) {
  return range[0] !== range[1];
}

/** Latest catalog year strictly before `currentYear`; null when none exist. */
export function resolvePreviousCatalogYear(
  catalogYears: readonly number[],
  currentYear: number,
): number | null {
  const sorted = uniqueSortedYears([...catalogYears]);
  const previousYears = sorted.filter((year) => year < currentYear);

  if (previousYears.length === 0) {
    return null;
  }

  return previousYears[previousYears.length - 1] ?? null;
}

/** Chip label for single-year panel stats compared to a prior catalog year. */
export function getSingleYearComparisonLabel(comparisonYear: number, currentYear: number): string {
  const earlierYear = Math.min(comparisonYear, currentYear);
  const laterYear = Math.max(comparisonYear, currentYear);

  return earlierYear === laterYear ? `${earlierYear}` : `${earlierYear} to ${laterYear}`;
}

/** Re-snap selection when snap targets change and the current range is no longer valid. */
export function normalizeSelectionToSnapTargets({
  selectedRange,
  snapTargets,
  fullRange,
}: {
  selectedRange: [number, number];
  snapTargets: number[] | null;
  fullRange: [number, number];
}): [number, number] | null {
  if (!snapTargets?.length) {
    return null;
  }

  if (!isRangeSelection(selectedRange)) {
    if (snapTargets.includes(selectedRange[0])) {
      return null;
    }

    const firstAvailable = snapTargets[0];
    return [firstAvailable, firstAvailable];
  }

  const snapped = snapBrushRange({
    rawStart: selectedRange[0],
    rawEnd: selectedRange[1],
    snapTargets,
    fullRange,
  });

  if (snapped[0] === selectedRange[0] && snapped[1] === selectedRange[1]) {
    return null;
  }

  return snapped;
}
