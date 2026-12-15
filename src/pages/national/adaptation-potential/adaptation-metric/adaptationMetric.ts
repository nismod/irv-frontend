import type { SelectOption } from '@/lib/mukhda/components/bespoke/select/selectOption';

/**
 * Metric shared by Slope Vegetation, Mangroves, and River Catchment Restoration.
 * Labels are the spec’s option lines. Values are the linked-data ids.
 * The spec names no default; the first option is the initial value.
 */

export const ADAPTATION_METRIC_LABEL = 'Metric';

export const ADAPTATION_METRIC_INFO = 'Select the adaptation opportunity metric to display.';

export type AdaptationMetric =
  'opportunity_area' | 'implementation_cost' | 'biodiversity_benefit' | 'carbon_benefit';

export const ADAPTATION_METRIC_OPTIONS: SelectOption<AdaptationMetric>[] = [
  { value: 'opportunity_area', label: 'Area' },
  { value: 'implementation_cost', label: 'Cost' },
  { value: 'biodiversity_benefit', label: 'Biodiversity' },
  { value: 'carbon_benefit', label: 'Carbon' },
];

const ADAPTATION_METRIC_CHART_TITLE: Record<AdaptationMetric, string> = {
  opportunity_area: 'Opportunity Area',
  implementation_cost: 'Implementation Cost',
  biodiversity_benefit: 'Biodiversity Benefit Index',
  carbon_benefit: 'Carbon Benefit',
};

/**
 * Chart, map, and profile name for a metric.
 * The dropdown stays the short option (`Area`, `Cost`, `Biodiversity`, `Carbon`).
 */
export function adaptationMetricChartTitle(metric: AdaptationMetric): string {
  return ADAPTATION_METRIC_CHART_TITLE[metric];
}
