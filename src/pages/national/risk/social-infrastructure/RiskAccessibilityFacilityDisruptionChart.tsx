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
import {
  buildRiskAccessibilityPeopleDisruptionItems,
  buildRiskAccessibilityTravelTimeItems,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityBarItems';
import {
  RISK_ACCESSIBILITY_DISRUPTION_IDS,
  RISK_ACCESSIBILITY_PEOPLE_BY_FACILITY_CHART_TITLE,
  RISK_ACCESSIBILITY_PEOPLE_DISRUPTED_EMPTY,
  RISK_ACCESSIBILITY_TRAVEL_BY_FACILITY_CHART_TITLE,
  RISK_ACCESSIBILITY_TRAVEL_TIME_DISRUPTION_IDS,
  RISK_ACCESSIBILITY_TRAVEL_TIME_EMPTY,
  riskAccessibilityDisruptionLabel,
  riskAccessibilitySizeLegendLabel,
  type RiskAccessibilityDisruptionType,
  type RiskAccessibilityMeasure,
} from '@/pages/national/risk/social-infrastructure/riskAccessibilityCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useRiskAccessibilityProfile } from '@/pages/national/risk/social-infrastructure/useRiskAccessibilityProfile';
import { demographicGroupLabel } from '@/pages/national/shared/controls/demographicGroups';
import {
  FACILITY_TYPE_COLOR,
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import { travelModeLabel } from '@/pages/national/shared/controls/travelMode';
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

type RiskAccessibilityFacilityDisruptionChartProps = {
  iso3: NationalIso3;
  /** Active Measure — people (3 disruption bars) vs travel time (2 bars). */
  measure: RiskAccessibilityMeasure;
};

/**
 * Dual facility×disruption compare for Disrupted Access Overview and Detail.
 * Subplot = facility (`FACILITY_TYPE_COLOR`); bars = disruption types.
 * People includes Isolated; travel time is closed / route only. Click writes
 * facility + disruption; same pair re-click is sticky. Selected has no
 * dismiss. Mosaic peers: facility×mode (facility + mode) and population
 * group (group only). Measure control alone switches people ↔ travel
 * mosaics — this chart never flips Measure. Subtitle is place · mode · group.
 */
export function RiskAccessibilityFacilityDisruptionChart({
  iso3,
  measure,
}: RiskAccessibilityFacilityDisruptionChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { facilityType, setFacilityType } = useSocialInfrastructureScenarioControls();
  const { travelMode, populationGroup, disruptionType, setDisruptionType } =
    useRiskAccessibilityLayerControls();
  const healthcareHighlight = useChartHighlight();
  const schoolsHighlight = useChartHighlight();

  const onPeople = measure === 'people';
  const disruptionIds = onPeople
    ? RISK_ACCESSIBILITY_DISRUPTION_IDS
    : RISK_ACCESSIBILITY_TRAVEL_TIME_DISRUPTION_IDS;
  const title = onPeople
    ? RISK_ACCESSIBILITY_PEOPLE_BY_FACILITY_CHART_TITLE
    : RISK_ACCESSIBILITY_TRAVEL_BY_FACILITY_CHART_TITLE;
  const emptyCopy = onPeople
    ? RISK_ACCESSIBILITY_PEOPLE_DISRUPTED_EMPTY
    : RISK_ACCESSIBILITY_TRAVEL_TIME_EMPTY;
  const sizeLabel = riskAccessibilitySizeLegendLabel(measure);
  const formatBarEnd = compactPeopleFormatter;
  const formatTooltipValue = tooltipValueWithUnit(peopleCountFormatter, sizeLabel);

  const hospitals = useRiskAccessibilityProfile(
    iso3,
    admId,
    'hospitals',
    travelMode,
    populationGroup,
    true,
  );
  const schools = useRiskAccessibilityProfile(
    iso3,
    admId,
    'schools',
    travelMode,
    populationGroup,
    true,
  );
  const hospitalData =
    hospitals.data != null && hospitals.data.adm_id === admId ? hospitals.data : undefined;
  const schoolData =
    schools.data != null && schools.data.adm_id === admId ? schools.data : undefined;
  const busy =
    (hospitalData == null && (hospitals.isPending || hospitals.isFetching)) ||
    (schoolData == null && (schools.isPending || schools.isFetching));
  const error = hospitals.isError || schools.isError;

  const placeName = hospitalData?.name ?? schoolData?.name;
  const subtitle = chartSubtitle(
    usePlaceProfileSubtitle(iso3, pin, placeName),
    travelModeLabel(travelMode),
    demographicGroupLabel(populationGroup),
  );

  const healthcareItems = useMemo(
    () =>
      onPeople
        ? buildRiskAccessibilityPeopleDisruptionItems(hospitalData, FACILITY_TYPE_COLOR.hospitals)
        : buildRiskAccessibilityTravelTimeItems(hospitalData, FACILITY_TYPE_COLOR.hospitals),
    [onPeople, hospitalData],
  );
  const schoolItems = useMemo(
    () =>
      onPeople
        ? buildRiskAccessibilityPeopleDisruptionItems(schoolData, FACILITY_TYPE_COLOR.schools)
        : buildRiskAccessibilityTravelTimeItems(schoolData, FACILITY_TYPE_COLOR.schools),
    [onPeople, schoolData],
  );
  const xDomain = useMemo(
    () => sharedBarValueDomain(healthcareItems, schoolItems),
    [healthcareItems, schoolItems],
  );
  const hasBar =
    healthcareItems.some((item) => item.value != null) ||
    schoolItems.some((item) => item.value != null);
  const emptyState = error || busy || hasBar ? '' : emptyCopy;
  const blankValues = busy || error;
  const healthcarePlot = blankValues
    ? healthcareItems.map((item) => ({ ...item, value: null }))
    : healthcareItems;
  const schoolsPlot = blankValues
    ? schoolItems.map((item) => ({ ...item, value: null }))
    : schoolItems;

  const selectable = !busy;
  const selectedLabel = `${facilityTypeLabel(facilityType)} · ${riskAccessibilityDisruptionLabel(disruptionType)}`;

  const onDisruptionSelect = (facility: FacilityType, id: string) => {
    if (!isCategoryOptionId(id, disruptionIds)) {
      return;
    }
    // Sticky — Measure control alone leaves this mosaic.
    if (facility === facilityType && id === disruptionType) {
      return;
    }
    setFacilityType(facility);
    setDisruptionType(id as RiskAccessibilityDisruptionType);
  };

  const healthcareTooltip = useFacilityDisruptionTooltip('hospitals', formatTooltipValue);
  const schoolsTooltip = useFacilityDisruptionTooltip('schools', formatTooltipValue);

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
          <FacilityDisruptionBars
            facility="hospitals"
            items={healthcarePlot}
            xDomain={xDomain}
            formatBarEnd={formatBarEnd}
            chartTitle={title}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : healthcareTooltip}
            highlight={busy ? undefined : healthcareHighlight}
            selectedId={facilityType === 'hospitals' ? disruptionType : null}
            onItemSelect={selectable ? (id) => onDisruptionSelect('hospitals', id) : undefined}
          />
          <FacilityDisruptionBars
            facility="schools"
            items={schoolsPlot}
            xDomain={xDomain}
            formatBarEnd={formatBarEnd}
            chartTitle={title}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : schoolsTooltip}
            highlight={busy ? undefined : schoolsHighlight}
            selectedId={facilityType === 'schools' ? disruptionType : null}
            onItemSelect={selectable ? (id) => onDisruptionSelect('schools', id) : undefined}
          />
        </ChartSubplotStack>
      </ChartSection>
    </ForegroundPanel>
  );
}

function useFacilityDisruptionTooltip(
  facility: FacilityType,
  formatValue: (value: number, item: BarItem) => string,
): ComponentType<ChartTooltipContentProps<BarItem>> {
  return useMemo(() => {
    function FacilityDisruptionTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(
        {
          ...datum,
          label: `${facilityTypeLabel(facility)} · ${datum.label}`,
        },
        { formatValue },
      );
    }
    return FacilityDisruptionTooltip;
  }, [facility, formatValue]);
}

function FacilityDisruptionBars({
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
