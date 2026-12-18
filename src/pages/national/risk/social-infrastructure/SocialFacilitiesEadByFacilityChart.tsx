import { useMemo } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSelectedCaption } from '@/lib/playfair/charts/shared/ChartSelectedCaption';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithCompactUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { buildSocialFacilitiesEadByFacilityItems } from '@/pages/national/risk/social-infrastructure/socialFacilitiesBarItems';
import {
  SOCIAL_FACILITIES_EAD_BY_FACILITY_CHART_EMPTY,
  SOCIAL_FACILITIES_EAD_BY_FACILITY_CHART_TITLE,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useSocialFacilitiesProfile } from '@/pages/national/risk/social-infrastructure/useSocialFacilitiesProfile';
import {
  FACILITY_TYPE_OPTIONS,
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import { returnPeriodLabel } from '@/pages/national/shared/controls/returnPeriod';
import { compactUsdFormatter, USD_PER_YEAR_LABEL } from '@/pages/national/shared/format/usdFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_PROFILE_ERROR,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const FACILITY_IDS = FACILITY_TYPE_OPTIONS.map((option) => option.id);
const formatEadTooltipValue = tooltipValueWithCompactUnit(compactUsdFormatter, USD_PER_YEAR_LABEL);

/**
 * Expected Annual Damages for healthcare vs schools at the place.
 * Mounted only while Metric is EAD (detail mosaic). Bar click writes facility
 * type only — sticky, no dismiss, no metric flip. Metric control alone leaves
 * EAD for Damaged Facility Count.
 */
export function SocialFacilitiesEadByFacilityChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const place = usePlaceProfileSubtitle(iso3, pin);
  const { facilityType, setFacilityType, floodScenario } =
    useSocialInfrastructureScenarioControls();
  const highlight = useChartHighlight();
  const title = SOCIAL_FACILITIES_EAD_BY_FACILITY_CHART_TITLE;
  const subtitle = chartSubtitle(place, returnPeriodLabel(floodScenario));

  const hospitals = useSocialFacilitiesProfile(iso3, admId, 'hospitals', floodScenario, true);
  const schools = useSocialFacilitiesProfile(iso3, admId, 'schools', floodScenario, true);
  const hospitalData =
    hospitals.data != null && hospitals.data.adm_id === admId ? hospitals.data : undefined;
  const schoolData =
    schools.data != null && schools.data.adm_id === admId ? schools.data : undefined;
  const busy =
    (hospitalData == null && (hospitals.isPending || hospitals.isFetching)) ||
    (schoolData == null && (schools.isPending || schools.isFetching));
  const error = hospitals.isError || schools.isError;

  const items = useMemo(
    () =>
      buildSocialFacilitiesEadByFacilityItems({
        hospitals: hospitalData?.ea_damages,
        schools: schoolData?.ea_damages,
      }),
    [hospitalData, schoolData],
  );
  const hasBar = items.some((item) => item.value != null);
  const emptyState = error || busy || hasBar ? '' : SOCIAL_FACILITIES_EAD_BY_FACILITY_CHART_EMPTY;
  const chartItems = busy ? items.map((item) => ({ ...item, value: null })) : items;

  const onItemSelect = (id: string) => {
    if (!isCategoryOptionId(id, FACILITY_IDS)) {
      return;
    }
    // Sticky — no toggle-off; Metric control leaves EAD.
    if (id === facilityType) {
      return;
    }
    setFacilityType(id as FacilityType);
  };

  const TooltipContent = useMemo(() => {
    function EadByFacilityTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(datum, {
        formatValue: formatEadTooltipValue,
      });
    }
    return EadByFacilityTooltip;
  }, []);

  return (
    <ForegroundPanel aria-label={title}>
      <ChartSection
        title={title}
        subtitle={subtitle}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={USD_PER_YEAR_LABEL} />}
        selected={<ChartSelectedCaption valueLabel={facilityTypeLabel(facilityType)} />}
      >
        <BarChart
          orientation="horizontal"
          items={chartItems}
          formatValue={compactUsdFormatter}
          ariaLabel={title}
          emptyState={emptyState}
          TooltipContent={busy ? undefined : TooltipContent}
          {...(busy ? {} : highlight)}
          selectedId={facilityType}
          onItemSelect={busy ? undefined : onItemSelect}
        />
      </ChartSection>
    </ForegroundPanel>
  );
}
