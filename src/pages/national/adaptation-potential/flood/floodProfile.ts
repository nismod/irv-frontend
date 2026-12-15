import { barMarkValue } from '@/lib/playfair/charts/band/bar/barMarkValue';
import { shareOfTotalPercent } from '@/lib/playfair/charts/shared/shareOfTotal';

import type { FloodUrbanisationClasses } from '@/pages/national/adaptation-potential/flood/fetchFlood';
import {
  FLOOD_URBANISATION_BANDS,
  urbanisationClassLabel,
} from '@/pages/national/adaptation-potential/flood/floodCopy';
import {
  YEARS_LABEL,
  yearsFormatter,
} from '@/pages/national/adaptation-potential/flood/floodFormat';
import type {
  PlaceCompositionRow,
  PlaceCompositionSlot,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import type { MetricFact } from '@/pages/national/shared/series/metricFact';

/**
 * Admin 0 Protection Standard for ranking chrome (detail + overview Top 10).
 * Not a National Profile scoreboard — subnational peers live on the bars.
 */
export type FloodProtectionMetric = {
  valueText: string | null;
  unit: string;
};

/** FLOPROS protection standard for the place — years beside the figure. */
export function buildFloodProtectionMetric(
  fact: MetricFact | null | undefined,
): FloodProtectionMetric {
  const amount = barMarkValue(fact?.value);
  return {
    valueText: amount == null ? null : yearsFormatter(amount),
    unit: YEARS_LABEL,
  };
}

/** Empty protection metric while the place profile fetches. */
export function floodProtectionPendingMetric(): FloodProtectionMetric {
  return { valueText: null, unit: YEARS_LABEL };
}

/**
 * Non-total urbanisation bars. Share is of published ``total``. A null slice
 * is omitted. A null total drops every share. Zero stays a bar.
 * Detail has no river-length scoreboard — these rows feed the class chart only.
 */
export function buildFloodUrbanisationClassRows(
  classes: FloodUrbanisationClasses,
): PlaceCompositionRow[] {
  const total = barMarkValue(classes.total.value);
  const rows: PlaceCompositionRow[] = [];

  for (const urbanisation of FLOOD_URBANISATION_BANDS) {
    const value = barMarkValue(classes[urbanisation].value);
    if (value == null) {
      continue;
    }
    const label = urbanisationClassLabel(urbanisation);
    rows.push({
      id: urbanisation,
      axisLabel: label,
      tooltipLabel: label,
      value,
      share: shareOfTotalPercent(value, total),
    });
  }

  return rows;
}

export function floodUrbanisationPendingSlots(): PlaceCompositionSlot[] {
  return FLOOD_URBANISATION_BANDS.map((urbanisation) => ({
    id: urbanisation,
    axisLabel: urbanisationClassLabel(urbanisation),
  }));
}
