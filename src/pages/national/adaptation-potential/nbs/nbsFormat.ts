import { COMPACT_BAR_END_OPTIONS } from '@/lib/playfair/format/engine/compact';
import { createNumberFormatter } from '@/lib/playfair/format/spec/createNumberFormatter';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';

import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import { km2Formatter } from '@/pages/national/shared/format/km2Format';
import { compactUsdFormatter, longUsdFormatter } from '@/pages/national/shared/format/usdFormat';

/** Size-legend unit for carbon benefit. */
export const TONNES_LABEL = 'tonnes';

/**
 * Map / hover / callout / profile — empty. Biodiversity is a dimensionless
 * mean relative biodiversity-benefit index (docs; CSV `unit=index` is schema
 * only). Same treatment as RWI (`RWI_SIZE_LEGEND_LABEL`).
 */
export const BIODIVERSITY_SIZE_LEGEND_LABEL = '';

/**
 * Size: / Size & color: tip — names the index (RWI pattern → `RWI`).
 * Figure stays bare (`1.4`, not `1.4 index`). Must match
 * `adaptationMetricChartTitle("biodiversity_benefit")`.
 */
export const BIODIVERSITY_SIZE_TIP_LABEL = 'Biodiversity Benefit Index';

/** Carbon (tonnes) — compact; unit lives on the size legend / map trail. */
export const tonnesFormatter = createNumberFormatter({
  kind: 'compact',
  ...COMPACT_BAR_END_OPTIONS,
});

/** Biodiversity index — one decimal; no unit trail (dimensionless). */
export const biodiversityIndexFormatter = createNumberFormatter({
  kind: 'decimal',
  places: 1,
});

/**
 * Profile / detail cells — long Absolute USD for implementation cost.
 * Charts and map hover use `nbsChartFormatter` instead.
 */
export function nbsProfileFormatter(metric: AdaptationMetric): NumberFormatter {
  switch (metric) {
    case 'opportunity_area':
      return km2Formatter;
    case 'implementation_cost':
      return longUsdFormatter;
    case 'biodiversity_benefit':
      return biodiversityIndexFormatter;
    case 'carbon_benefit':
      return tonnesFormatter;
  }
}

/**
 * Chart tip + tooltip + map hover / ranking — compact Absolute USD for cost
 * (same formatter on tip and tooltip).
 */
export function nbsChartFormatter(metric: AdaptationMetric): NumberFormatter {
  switch (metric) {
    case 'opportunity_area':
      return km2Formatter;
    case 'implementation_cost':
      return compactUsdFormatter;
    case 'biodiversity_benefit':
      return biodiversityIndexFormatter;
    case 'carbon_benefit':
      return tonnesFormatter;
  }
}

/** Map selection callout — long Absolute USD for cost only. */
export function nbsCalloutFormatter(metric: AdaptationMetric): NumberFormatter | undefined {
  return metric === 'implementation_cost' ? longUsdFormatter : undefined;
}
