import {
  countPercentSizeDualReadout,
  mixSegmentDualCaption,
  type SizeDualReadoutParts,
} from '@/lib/playfair/legend/panel/sizeDualCaptions';

import { populationSliceUnit } from '@/pages/national/exposure/population/populationCopy';
import {
  compactPeopleFormatter,
  peoplePercentFormatter,
} from '@/pages/national/shared/format/peopleFormat';

const PEOPLE = populationSliceUnit('total');

/** Absolute with unit for Percentage muted counterpart (`640K people`). */
function peopleWithUnit(n: number): string {
  return `${compactPeopleFormatter(n)} ${PEOPLE}`;
}

export type PopulationDualReadout = SizeDualReadoutParts;

/**
 * Size dual for demographic subsets (age / sex / childbearing).
 * Dual primary is number-only; Absolute trails `people` via
 * `mapInlineUnit(sizeLegendLabel)`. Muted Absolute under Percentage includes
 * `people` (`formatAbsoluteInSuffix`).
 *
 * | Mode       | primary   | muted counterpart   |
 * |------------|-----------|---------------------|
 * | Absolute   | `{compact}` | `({%})`           |
 * | Percentage | `{%}`     | `({compact} people)` |
 *
 * Share is of this place’s total people. No opposite-mode rank.
 */
export function populationSizeDualReadout({
  isPercentage,
  value,
  counterpart,
}: {
  isPercentage: boolean;
  value: number;
  /** Opposite display-mode magnitude for this admin unit. */
  counterpart: number | null | undefined;
}): PopulationDualReadout | null {
  return countPercentSizeDualReadout({
    isPercentage,
    value,
    counterpart,
    formatAbsolute: compactPeopleFormatter,
    formatAbsoluteInSuffix: peopleWithUnit,
    formatPercent: peoplePercentFormatter,
  });
}

/**
 * Mix tooltip region-summary label — sentence case.
 * Size legend stays on `populationSizeLegendLabel` (`people` / `%`); Mix
 * has no End legend row.
 */
export const POPULATION_MIX_TOTAL_LABEL = 'Total population';

/**
 * Mix tooltip region summary for Total Mix — labeled absolute people line
 * under the place title (ranking Mix is Total-only). Same value spelling as
 * Mix segments; no swatch.
 */
export function populationMixTotalSummary({
  absoluteCount,
}: {
  absoluteCount: number | null | undefined;
}): { label: string; value: string } | null {
  if (absoluteCount == null || !Number.isFinite(absoluteCount)) {
    return null;
  }
  return {
    label: POPULATION_MIX_TOTAL_LABEL,
    value: peopleWithUnit(absoluteCount),
  };
}

/**
 * Mix segment caption — absolute headcount emphatic (with `people`), composition
 * share always muted. Does not follow display mode (age/sex stack share ≠ map
 * `% of people`). Unit lives on the value — End label only keys the tip map
 * metric.
 *
 * | Value              | Muted suffix |
 * |--------------------|--------------|
 * | `{compact} people` | `({%})`      |
 */
export function populationMixSegmentCaption({
  sharePercent,
  absoluteCount,
}: {
  sharePercent: number;
  absoluteCount: number | null | undefined;
}): { value: string; suffix?: string } {
  const absoluteText =
    absoluteCount != null && Number.isFinite(absoluteCount) ? peopleWithUnit(absoluteCount) : null;

  return mixSegmentDualCaption({
    percentText: peoplePercentFormatter(sharePercent),
    absoluteText,
  });
}
