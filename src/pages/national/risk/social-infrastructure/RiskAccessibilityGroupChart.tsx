import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { mapInlineUnit } from '@/lib/playfair/legend/panel/choroplethLegendUnits';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskAccessibilityLayerControls } from '@/pages/national/risk/social-infrastructure/riskAccessibilityAtoms';
import {
  buildRiskAccessibilityGroupRows,
  RISK_ACCESSIBILITY_GROUP_PENDING_SLOTS,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityBarItems';
import {
  RISK_ACCESSIBILITY_GROUP_CHART_EMPTY,
  RISK_ACCESSIBILITY_PEOPLE_BY_GROUP_CHART_TITLE,
  RISK_ACCESSIBILITY_TRAVEL_BY_GROUP_CHART_TITLE,
  riskAccessibilityDisruptionLabel,
  riskAccessibilitySizeLegendLabel,
  type RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useRiskAccessibilityProfilesByGroup } from '@/pages/national/risk/social-infrastructure/useRiskAccessibilityProfilesByGroup';
import { PlaceCompositionChart } from '@/pages/national/shared/composition/PlaceCompositionChart';
import { DEMOGRAPHIC_GROUP_OPTIONS } from '@/pages/national/shared/controls/demographicGroups';
import {
  FACILITY_TYPE_COLOR,
  facilityTypeLabel,
} from '@/pages/national/shared/controls/facilityType';
import { travelModeLabel } from '@/pages/national/shared/controls/travelMode';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_PROFILE_EMPTY,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { ProfileStatusPanel } from '@/pages/national/shared/profile/ProfileStatusPanel';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import {
  isCategoryOptionId,
  nextCategorySelection,
} from '@/pages/national/shared/series/nextCategorySelection';

const GROUP_IDS = DEMOGRAPHIC_GROUP_OPTIONS.map((option) => option.value);

type RiskAccessibilityGroupChartProps = {
  iso3: NationalIso3;
  /** Active Measure — people vs travel time for the session disruption. */
  measure: RiskAccessibilityMeasure;
};

/**
 * Absolute demographic-group bars for Disrupted Access Overview and Detail.
 * Fixed dims: session facility · mode · disruption · measure (title carries
 * measure; subtitle carries the rest). Bars = population groups, painted with
 * `FACILITY_TYPE_COLOR` for the session facility. Click writes population
 * group only — Total is home for re-click / dismiss. Mosaic peers:
 * facility×disruption and facility×mode duals. Never writes facility,
 * disruption, mode, or measure (Measure control alone switches mosaics).
 */
export function RiskAccessibilityGroupChart({ iso3, measure }: RiskAccessibilityGroupChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { facilityType } = useSocialInfrastructureScenarioControls();
  const { travelMode, populationGroup, setPopulationGroup, disruptionType } =
    useRiskAccessibilityLayerControls();

  const onPeople = measure === 'people';
  const title = onPeople
    ? RISK_ACCESSIBILITY_PEOPLE_BY_GROUP_CHART_TITLE
    : RISK_ACCESSIBILITY_TRAVEL_BY_GROUP_CHART_TITLE;
  const sizeLabel = riskAccessibilitySizeLegendLabel(measure);

  const { byGroup, isPending, isError } = useRiskAccessibilityProfilesByGroup(
    iso3,
    admId,
    facilityType,
    travelMode,
    true,
  );
  const placeName = byGroup.find((entry) => entry.data != null)?.data?.name;
  const subtitle = chartSubtitle(
    usePlaceProfileSubtitle(iso3, pin, placeName),
    facilityTypeLabel(facilityType),
    travelModeLabel(travelMode),
    riskAccessibilityDisruptionLabel(disruptionType),
  );

  const selectedId = populationGroup;
  const offHome = populationGroup !== 'total';
  const clearToTotal = () => setPopulationGroup('total');
  const selectGroup = (id: string) => {
    if (!isCategoryOptionId(id, GROUP_IDS)) {
      return;
    }
    setPopulationGroup(nextCategorySelection(populationGroup, id, 'total'));
  };

  if (byGroup.every((entry) => entry.data == null) && !isPending && !isError) {
    return <ProfileStatusPanel title={title}>{NATIONAL_PROFILE_EMPTY}</ProfileStatusPanel>;
  }

  const rows =
    isPending || isError
      ? []
      : buildRiskAccessibilityGroupRows(
          byGroup,
          disruptionType,
          measure,
          FACILITY_TYPE_COLOR[facilityType],
        );

  return (
    <PlaceCompositionChart
      title={title}
      subtitle={subtitle}
      rows={rows}
      pendingSlots={RISK_ACCESSIBILITY_GROUP_PENDING_SLOTS}
      busy={isPending}
      error={isError}
      isPercentage={false}
      sizeLabel={sizeLabel}
      emptyMessage={RISK_ACCESSIBILITY_GROUP_CHART_EMPTY}
      formatBarEnd={compactPeopleFormatter}
      formatTooltipValue={tooltipValueWithUnit(peopleCountFormatter, mapInlineUnit(sizeLabel))}
      selectedId={selectedId}
      onCategorySelect={selectGroup}
      onSelectionDismiss={offHome ? clearToTotal : undefined}
      selectionDismissLabel="Show total"
      selectionEmptyLabel="Total"
    />
  );
}
