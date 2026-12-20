import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import {
  FACILITY_METRIC_INFO,
  FACILITY_METRIC_LABEL,
  FACILITY_METRIC_OPTIONS,
  FACILITY_POPULATION_GROUP_INFO,
  type FacilityMetric,
} from '@/pages/national/exposure/facility/facilityMetric';
import {
  DEMOGRAPHIC_GROUP_LABEL,
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';

/**
 * Metric toggle (count vs per 100,000 people), plus the population group
 * select when the metric is per 100,000 (the count has no group; the hidden
 * group is kept in session). Layer-agnostic: shared by `FacilityExposureCard`
 * (drawer) and `FacilityControlsPanel` (Overview) for both Healthcare and
 * Educational facilities, each bound to its own jotai atoms via
 * `useHealthcareFacilitiesLayerControls` / `useEducationalFacilitiesLayerControls`.
 */
export function FacilityFields({
  metric,
  onMetricChange,
  populationGroup,
  onPopulationGroupChange,
}: {
  metric: FacilityMetric;
  onMetricChange: (metric: FacilityMetric) => void;
  populationGroup: DemographicGroup;
  onPopulationGroupChange: (group: DemographicGroup) => void;
}) {
  return (
    <>
      <SegmentedControlField
        label={FACILITY_METRIC_LABEL}
        info={FACILITY_METRIC_INFO}
        ariaLabel={FACILITY_METRIC_LABEL}
        options={FACILITY_METRIC_OPTIONS}
        value={metric}
        onValueChange={onMetricChange}
      />
      {metric === 'per_100k' ? (
        <SelectField
          label={DEMOGRAPHIC_GROUP_LABEL}
          info={FACILITY_POPULATION_GROUP_INFO}
          options={DEMOGRAPHIC_GROUP_OPTIONS}
          value={populationGroup}
          onValueChange={onPopulationGroupChange}
        />
      ) : null}
    </>
  );
}
