import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import {
  absoluteShareSizeDualReadout,
  mixSegmentDualCaption,
  type SizeDualReadoutParts,
} from '@/lib/playfair/legend/panel/sizeDualCaptions';

import { compactKmFormatter, KM_LABEL } from '@/pages/national/shared/format/kmFormat';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';

export type RoadsDualReadout = SizeDualReadoutParts;

/** Absolute length with unit for Mix segment tooltips (`12.4 km`). */
function kmWithUnit(n: number): string {
  return `${compactKmFormatter(n)} ${KM_LABEL}`;
}

/**
 * Absolute-only Size dual for a subset road class (share of this place’s All).
 * Measure noun is `ROADS_MEASURE_TITLE`; `km` trails via `mapInlineUnit`.
 *
 * | Surface      | Figure                |
 * |--------------|----------------------|
 * | Callout/map  | `{km}` + muted `%`   |
 * | Size rank    | `{km}` + `#n`        |
 */
export function roadsSizeDualReadout({
  value,
  total,
  formatValue,
}: {
  value: number;
  total: number | null | undefined;
  formatValue: NumberFormatter;
}): RoadsDualReadout | null {
  return absoluteShareSizeDualReadout({
    value,
    total,
    formatValue,
    formatShare: peoplePercentFormatter,
  });
}

/**
 * Mix class caption — absolute length emphatic (with `km`), composition share
 * always muted. Unit lives on the value — End label only keys the tip map
 * metric. Also used for flood river-network Mix (urbanisation length).
 *
 * | Value           | Muted suffix |
 * |-----------------|--------------|
 * | `{compact} km`  | `({%})`      |
 */
export function roadsMixSegmentCaption({
  sharePercent,
  absoluteKm,
}: {
  sharePercent: number;
  absoluteKm: number | null | undefined;
}): { value: string; suffix?: string } {
  const absoluteText =
    absoluteKm != null && Number.isFinite(absoluteKm) ? kmWithUnit(absoluteKm) : null;

  return mixSegmentDualCaption({
    percentText: peoplePercentFormatter(sharePercent),
    absoluteText,
  });
}
