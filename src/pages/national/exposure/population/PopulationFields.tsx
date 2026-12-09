import { SelectField } from '@/lib/mukhda/components/bespoke/select/SelectField';
import { SegmentedControlField } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControlField';

import { POPULATION_GROUP_INFO } from '@/pages/national/exposure/population/populationCopy';
import {
  ABSOLUTE_PERCENTAGE_INFO,
  ABSOLUTE_PERCENTAGE_LABEL,
  ABSOLUTE_PERCENTAGE_OPTIONS,
  type AbsolutePercentageMode,
} from '@/pages/national/shared/controls/absolutePercentage';
import {
  DEMOGRAPHIC_GROUP_LABEL,
  DEMOGRAPHIC_GROUP_OPTIONS,
  type DemographicGroup,
} from '@/pages/national/shared/controls/demographicGroups';

/**
 * Demographic-group select, plus the totals / percentages toggle when a
 * single group is chosen (the all-people total has no percentage view). Hidden
 * display-mode selections are kept in session. Shared by the drawer
 * `PopulationCard` and the Overview `PopulationControlsPanel`; both bind the
 * same jotai atoms via `usePopulationLayerControls`.
 */
export function PopulationFields({
  populationGroup,
  onPopulationGroupChange,
  displayMode,
  onDisplayModeChange,
}: {
  populationGroup: DemographicGroup;
  onPopulationGroupChange: (populationGroup: DemographicGroup) => void;
  displayMode: AbsolutePercentageMode;
  onDisplayModeChange: (displayMode: AbsolutePercentageMode) => void;
}) {
  return (
    <>
      <SelectField
        label={DEMOGRAPHIC_GROUP_LABEL}
        info={POPULATION_GROUP_INFO}
        options={DEMOGRAPHIC_GROUP_OPTIONS}
        value={populationGroup}
        onValueChange={onPopulationGroupChange}
      />
      {populationGroup !== 'total' ? (
        <SegmentedControlField
          label={ABSOLUTE_PERCENTAGE_LABEL}
          info={ABSOLUTE_PERCENTAGE_INFO}
          ariaLabel={ABSOLUTE_PERCENTAGE_LABEL}
          options={ABSOLUTE_PERCENTAGE_OPTIONS}
          value={displayMode}
          onValueChange={onDisplayModeChange}
        />
      ) : null}
    </>
  );
}
