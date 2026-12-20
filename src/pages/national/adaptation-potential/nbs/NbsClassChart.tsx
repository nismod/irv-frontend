import type { ReactNode } from 'react';

import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import type { AdaptationMetric } from '@/pages/national/adaptation-potential/adaptation-metric/adaptationMetric';
import {
  nbsClassChartEmpty,
  nbsClassChartTitle,
  nbsSizeLegendLabel,
  nbsSizeTipLabel,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import { nbsChartFormatter } from '@/pages/national/adaptation-potential/nbs/nbsFormat';
import {
  nbsLandUsePendingSlots,
  nbsShorelinePendingSlots,
} from '@/pages/national/adaptation-potential/nbs/nbsProfile';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';

const LAND_USE_PENDING = nbsLandUsePendingSlots();
const SHORELINE_PENDING = nbsShorelinePendingSlots();

type NonCostMetric = Exclude<AdaptationMetric, 'implementation_cost'>;

type NbsClassChartProps = {
  /** ``land_use`` for Slope; ``shoreline`` for Mangroves. */
  kind: 'land_use' | 'shoreline';
  /** Non-cost measure on the map. Cost uses `NbsCostClassChart`. */
  metric: NonCostMetric;
  subtitle: string;
  /** One figure before the encoding legend, such as the published total. */
  figures?: ReactNode;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
  /** Class id when it is a bar. Null for All. */
  selectedId?: string | null;
  onCategorySelect?: (id: string) => void;
  /** Clears the class pin to Total. */
  onSelectionDismiss?: () => void;
};

/**
 * Class split of a non-cost measure on the map.
 * Area and carbon tooltips show each slice's share of the published total.
 * Biodiversity omits that share — the rows arrive with a null share.
 * A second click and Selected dismiss both snap back to Total.
 * Cost mounts `NbsCostClassChart` instead (dual approach subplots).
 */
export function NbsClassChart({
  kind,
  metric,
  subtitle,
  figures,
  rows,
  busy,
  error,
  selectedId,
  onCategorySelect,
  onSelectionDismiss,
}: NbsClassChartProps) {
  return (
    <PlaceCompositionChart
      title={nbsClassChartTitle(metric, kind)}
      subtitle={subtitle}
      figures={figures}
      rows={rows}
      pendingSlots={kind === 'land_use' ? LAND_USE_PENDING : SHORELINE_PENDING}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={nbsSizeTipLabel(metric) ?? nbsSizeLegendLabel(metric)}
      emptyMessage={nbsClassChartEmpty(metric, kind)}
      formatBarEnd={nbsChartFormatter(metric)}
      formatTooltipValue={tooltipValueWithCompactUnit(
        nbsChartFormatter(metric),
        nbsSizeLegendLabel(metric),
      )}
      selectedId={selectedId}
      onCategorySelect={onCategorySelect}
      onSelectionDismiss={onSelectionDismiss}
      selectionDismissLabel="Show total"
      selectionEmptyLabel="Total"
    />
  );
}
