import { FacilityFields } from '@/pages/national/exposure/facility/FacilityFields';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import { OverviewFigureControls } from '@/pages/national/overview/OverviewFigureControls';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';

/**
 * Overview facility controls (metric; population group for per 100,000).
 * Layer-agnostic: the Healthcare and Educational Overviews each pass their own
 * session values from `use*FacilitiesLayerControls`, which are the same jotai
 * atoms their drawer Cards bind — Map and Overview stay in sync. Rendered as
 * the first mosaic tile via `FacilityFiguresBody` `controls`.
 */
export function FacilityControlsPanel({
  ariaLabel,
  metric,
  onMetricChange,
  populationGroup,
  onPopulationGroupChange,
}: {
  /** Names the control group for assistive tech, e.g. "Healthcare facilities display controls". */
  ariaLabel: string;
  metric: FacilityMetric;
  onMetricChange: (metric: FacilityMetric) => void;
  populationGroup: DemographicGroup;
  onPopulationGroupChange: (group: DemographicGroup) => void;
}) {
  return (
    <OverviewFigureControls ariaLabel={ariaLabel}>
      <FacilityFields
        metric={metric}
        onMetricChange={onMetricChange}
        populationGroup={populationGroup}
        onPopulationGroupChange={onPopulationGroupChange}
      />
    </OverviewFigureControls>
  );
}
