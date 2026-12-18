import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import { FacilityFiguresBody } from '@/pages/national/exposure/facility/FacilityFiguresBody';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';

type FacilityDetailPanelProps = {
  card: FacilityCard;
  iso3: NationalIso3;
  metric: FacilityMetric;
  populationGroup: DemographicGroup;
  onMetricChange: (metric: FacilityMetric) => void;
  onPopulationGroupChange: (group: DemographicGroup) => void;
};

/**
 * Opaque-pane body for a facility layer: full-width rate-by-group chart
 * (inline Facility Count metric) then full-width ranking. Chart tree lives in
 * `FacilityFiguresBody` (shared with Overview). Rate chart follows
 * the pin; ranking stays the choropleth series. Metric/group selection lives
 * on the card and rate chart. No National Profile tile.
 */
export function FacilityDetailPanel({
  card,
  iso3,
  metric,
  populationGroup,
  onMetricChange,
  onPopulationGroupChange,
}: FacilityDetailPanelProps) {
  return (
    <FacilityFiguresBody
      card={card}
      iso3={iso3}

      metric={metric}
      populationGroup={populationGroup}
      onMetricChange={onMetricChange}
      onPopulationGroupChange={onPopulationGroupChange}
    />
  );
}
