import { useMemo, type ComponentType } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { sharedBarValueDomain } from '@/lib/playfair/charts/band/bar/sharedBarValueDomain';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import { ChartSubplot } from '@/lib/playfair/charts/shared/ChartSubplot';
import { ChartSubplotStack } from '@/lib/playfair/charts/shared/ChartSubplotStack';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem, ChartHoverProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiskAccessibilityLayerControls } from '@/pages/national/risk/social-infrastructure/riskAccessibilityAtoms';
import { buildRiskAccessibilityFacilityModeItems } from '@/pages/national/risk/social-infrastructure/riskAccessibilityBarItems';
import {
  RISK_ACCESSIBILITY_FACILITY_MODE_CHART_EMPTY,
  RISK_ACCESSIBILITY_PEOPLE_BY_FACILITY_MODE_CHART_TITLE,
  RISK_ACCESSIBILITY_TRAVEL_BY_FACILITY_MODE_CHART_TITLE,
  riskAccessibilityDisruptionLabel,
  riskAccessibilitySizeLegendLabel,
  type RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useRiskAccessibilityProfilesByFacilityMode } from '@/pages/national/risk/social-infrastructure/useRiskAccessibilityProfilesByFacilityMode';
import { demographicGroupLabel } from '@/pages/national/shared/controls/demographicGroups';
import {
  FACILITY_TYPE_COLOR,
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import {
  TRAVEL_MODE_OPTIONS,
  travelModeLabel,
  type TravelMode,
} from '@/pages/national/shared/controls/travelMode';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_PROFILE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const MODE_IDS = TRAVEL_MODE_OPTIONS.map((option) => option.id);

type RiskAccessibilityFacilityModeChartProps = {
  iso3: NationalIso3;
  /** Active Measure — people vs travel time at session disruption × group. */
  measure: RiskAccessibilityMeasure;
};

/**
 * Dual facility×mode compare for Disrupted Access Overview and Detail.
 * Subplot = facility (`FACILITY_TYPE_COLOR`); bars = Pedestrian / Motorised.
 * Fixed dims: session disruption · measure · population group. Click writes
 * facility + mode; same pair re-click is sticky. Selected has no dismiss.
 * Sibling tiles: facility×disruption (facility + disruption) and population
 * group (group only). Never flips Measure. Subtitle is place · group ·
 * disruption.
 */
export function RiskAccessibilityFacilityModeChart({
  iso3,
  measure,
}: RiskAccessibilityFacilityModeChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { facilityType, setFacilityType } = useSocialInfrastructureScenarioControls();
  const { travelMode, setTravelMode, populationGroup, disruptionType } =
    useRiskAccessibilityLayerControls();
  const healthcareHighlight = useChartHighlight();
  const schoolsHighlight = useChartHighlight();

  const onPeople = measure === 'people';
  const title = onPeople
    ? RISK_ACCESSIBILITY_PEOPLE_BY_FACILITY_MODE_CHART_TITLE
    : RISK_ACCESSIBILITY_TRAVEL_BY_FACILITY_MODE_CHART_TITLE;
  const sizeLabel = riskAccessibilitySizeLegendLabel(measure);
  const formatBarEnd = compactPeopleFormatter;
  const formatTooltipValue = tooltipValueWithUnit(peopleCountFormatter, sizeLabel);

  const { byFacilityMode, isPending, isError } = useRiskAccessibilityProfilesByFacilityMode(
    iso3,
    admId,
    populationGroup,
    true,
  );
  const busy = isPending;
  const error = isError;

  const placeName = byFacilityMode.find((entry) => entry.data != null)?.data?.name;
  const subtitle = chartSubtitle(
    usePlaceProfileSubtitle(iso3, pin, placeName),
    demographicGroupLabel(populationGroup),
    riskAccessibilityDisruptionLabel(disruptionType),
  );

  const healthcareModes = useMemo(
    () => byFacilityMode.filter((entry) => entry.facility === 'hospitals'),
    [byFacilityMode],
  );
  const schoolModes = useMemo(
    () => byFacilityMode.filter((entry) => entry.facility === 'schools'),
    [byFacilityMode],
  );
  const healthcareItems = useMemo(
    () =>
      buildRiskAccessibilityFacilityModeItems(
        healthcareModes,
        disruptionType,
        measure,
        FACILITY_TYPE_COLOR.hospitals,
      ),
    [healthcareModes, disruptionType, measure],
  );
  const schoolItems = useMemo(
    () =>
      buildRiskAccessibilityFacilityModeItems(
        schoolModes,
        disruptionType,
        measure,
        FACILITY_TYPE_COLOR.schools,
      ),
    [schoolModes, disruptionType, measure],
  );
  const xDomain = useMemo(
    () => sharedBarValueDomain(healthcareItems, schoolItems),
    [healthcareItems, schoolItems],
  );
  const hasBar =
    healthcareItems.some((item) => item.value != null) ||
    schoolItems.some((item) => item.value != null);
  const emptyState = error || busy || hasBar ? '' : RISK_ACCESSIBILITY_FACILITY_MODE_CHART_EMPTY;
  const blankValues = busy || error;
  const healthcarePlot = blankValues
    ? healthcareItems.map((item) => ({ ...item, value: null }))
    : healthcareItems;
  const schoolsPlot = blankValues
    ? schoolItems.map((item) => ({ ...item, value: null }))
    : schoolItems;

  const selectable = !busy;
  const selectedLabel = `${facilityTypeLabel(facilityType)} · ${travelModeLabel(travelMode)}`;

  const onModeSelect = (facility: FacilityType, id: string) => {
    if (!isCategoryOptionId(id, MODE_IDS)) {
      return;
    }
    // Sticky — Measure control alone leaves this mosaic.
    if (facility === facilityType && id === travelMode) {
      return;
    }
    setFacilityType(facility);
    setTravelMode(id as TravelMode);
  };

  const healthcareTooltip = useFacilityModeTooltip('hospitals', formatTooltipValue);
  const schoolsTooltip = useFacilityModeTooltip('schools', formatTooltipValue);

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={sizeLabel} />}
        selected={<ChartSelectedCaption valueLabel={selectedLabel} />}
      >
        <ChartSubplotStack>
          <FacilityModeBars
            facility="hospitals"
            items={healthcarePlot}
            xDomain={xDomain}
            formatBarEnd={formatBarEnd}
            chartTitle={title}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : healthcareTooltip}
            highlight={busy ? undefined : healthcareHighlight}
            selectedId={facilityType === 'hospitals' ? travelMode : null}
            onItemSelect={selectable ? (id) => onModeSelect('hospitals', id) : undefined}
          />
          <FacilityModeBars
            facility="schools"
            items={schoolsPlot}
            xDomain={xDomain}
            formatBarEnd={formatBarEnd}
            chartTitle={title}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : schoolsTooltip}
            highlight={busy ? undefined : schoolsHighlight}
            selectedId={facilityType === 'schools' ? travelMode : null}
            onItemSelect={selectable ? (id) => onModeSelect('schools', id) : undefined}
          />
        </ChartSubplotStack>
      </ChartSection>
    </ForegroundPanel>
  );
}

function useFacilityModeTooltip(
  facility: FacilityType,
  formatValue: (value: number, item: BarItem) => string,
): ComponentType<ChartTooltipContentProps<BarItem>> {
  return useMemo(() => {
    function FacilityModeTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(
        {
          ...datum,
          label: `${facilityTypeLabel(facility)} · ${datum.label}`,
        },
        { formatValue },
      );
    }
    return FacilityModeTooltip;
  }, [facility, formatValue]);
}

function FacilityModeBars({
  facility,
  items,
  xDomain,
  formatBarEnd,
  chartTitle,
  emptyState,
  TooltipContent,
  highlight,
  selectedId = null,
  onItemSelect,
}: {
  facility: FacilityType;
  items: BarItem[];
  xDomain: [number, number];
  formatBarEnd: (value: number) => string;
  chartTitle: string;
  emptyState: string;
  TooltipContent?: ComponentType<ChartTooltipContentProps<BarItem>>;
  highlight?: ChartHoverProps;
  selectedId?: string | null;
  onItemSelect?: (id: string) => void;
}) {
  const title = facilityTypeLabel(facility);
  return (
    <ChartSubplot title={title}>
      <BarChart
        orientation="horizontal"
        items={items}
        xDomain={xDomain}
        formatValue={formatBarEnd}
        ariaLabel={`${chartTitle} · ${title}`}
        emptyState={emptyState}
        TooltipContent={TooltipContent}
        {...(highlight ?? {})}
        selectedId={selectedId}
        onItemSelect={onItemSelect}
      />
    </ChartSubplot>
  );
}
