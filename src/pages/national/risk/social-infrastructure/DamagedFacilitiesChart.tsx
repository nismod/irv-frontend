import { useMemo, type ComponentType, type ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { BarChart } from '@/lib/playfair/charts/band/bar/BarChart';
import { sharedBarValueDomain } from '@/lib/playfair/charts/band/bar/sharedBarValueDomain';
import { ChartSection } from '@/lib/playfair/charts/shared/ChartSection';
import { ChartSubplot } from '@/lib/playfair/charts/shared/ChartSubplot';
import { ChartSubplotStack } from '@/lib/playfair/charts/shared/ChartSubplotStack';
import type { ChartTooltipContentProps } from '@/lib/playfair/charts/shared/interaction/chartTooltipProps';
import type { BarItem, ChartHoverProps } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';
import { barTooltipPreset } from '@/lib/playfair/charts/tooltip/presets/barTooltipPreset';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { ChartLegendSizeItem } from '@/lib/playfair/legend/panel/ChartLegendSizeItem';

import { facilityCountFormatter } from '@/pages/national/exposure/facility/facilityFormat';
import type { SocialFacilitiesProfileThresholds } from '@/pages/national/risk/social-infrastructure/fetchSocialFacilities';
import { buildSocialFacilitiesThresholdItems } from '@/pages/national/risk/social-infrastructure/socialFacilitiesBarItems';
import {
  SOCIAL_FACILITIES_COUNT_UNIT,
  SOCIAL_FACILITIES_THRESHOLD_CHART_EMPTY,
  SOCIAL_FACILITIES_THRESHOLD_CHART_TITLE,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import {
  FACILITY_TYPE_COLOR,
  facilityTypeLabel,
  type FacilityType,
} from '@/pages/national/shared/controls/facilityType';
import { NATIONAL_PROFILE_ERROR } from '@/pages/national/shared/profile/profileBlockTitle';

const formatThresholdTooltipValue = tooltipValueWithUnit(
  facilityCountFormatter,
  SOCIAL_FACILITIES_COUNT_UNIT,
);

type DamagedFacilitiesChartProps = {
  subtitle: string;
  healthcare: SocialFacilitiesProfileThresholds | undefined;
  schools: SocialFacilitiesProfileThresholds | undefined;
  busy: boolean;
  error: boolean;
  /**
   * Session facility type. When set with `activeThreshold`, only that subplot
   * shows the selected bar (threshold ids collide across subplots).
   */
  activeFacility?: FacilityType;
  /** Session damage threshold while Metric is Damaged Facility Count. */
  activeThreshold?: string | null;
  /**
   * Session writes: facility type + threshold id. Overview and Map both pass
   * when selecting. Caller keeps selection within Damaged Facility Count
   * (sticky re-click).
   */
  onThresholdSelect?: (facility: FacilityType, thresholdId: string) => void;
  /** Selected caption slot when a threshold is active. */
  selected?: ReactNode;
};

/**
 * Dual comparison: healthcare and schools at each damage cutoff, as two
 * subplots under one figure. Thresholds are bar labels; facility is the
 * subplot title. Shared value domain keeps lengths comparable. Moderate+
 * includes Extensive+ and Complete — bars are magnitudes, not shares of one
 * total. Mounted while Metric is Damaged Facility Count — selection writes
 * facility + threshold within that metric; Metric control alone returns to
 * EAD. Overview and Map share the same selection path (Admin 0 on Overview).
 */
export function DamagedFacilitiesChart({
  subtitle,
  healthcare,
  schools,
  busy,
  error,
  activeFacility,
  activeThreshold = null,
  onThresholdSelect,
  selected,
}: DamagedFacilitiesChartProps) {
  const healthcareHighlight = useChartHighlight();
  const schoolsHighlight = useChartHighlight();
  const healthcareItems = useMemo(
    () => buildSocialFacilitiesThresholdItems(healthcare, FACILITY_TYPE_COLOR.hospitals),
    [healthcare],
  );
  const schoolItems = useMemo(
    () => buildSocialFacilitiesThresholdItems(schools, FACILITY_TYPE_COLOR.schools),
    [schools],
  );
  const xDomain = useMemo(
    () => sharedBarValueDomain(healthcareItems, schoolItems),
    [healthcareItems, schoolItems],
  );
  const hasBar =
    healthcareItems.some((item) => item.value != null) ||
    schoolItems.some((item) => item.value != null);
  const emptyState = error || busy || hasBar ? '' : SOCIAL_FACILITIES_THRESHOLD_CHART_EMPTY;
  const blankValues = busy || error;
  const healthcarePlot = blankValues
    ? healthcareItems.map((item) => ({ ...item, value: null }))
    : healthcareItems;
  const schoolsPlot = blankValues
    ? schoolItems.map((item) => ({ ...item, value: null }))
    : schoolItems;
  const TooltipContent = useMemo(() => {
    function DamagedFacilitiesTooltip({ datum }: ChartTooltipContentProps<BarItem>) {
      return barTooltipPreset(datum, {
        formatValue: formatThresholdTooltipValue,
      });
    }
    return DamagedFacilitiesTooltip;
  }, []);

  const selectable = onThresholdSelect != null && !busy;

  return (
    <ForegroundPanel aria-label={SOCIAL_FACILITIES_THRESHOLD_CHART_TITLE}>
      <ChartSection
        title={SOCIAL_FACILITIES_THRESHOLD_CHART_TITLE}
        subtitle={subtitle}
        busy={busy}
        error={error}
        errorDetail={NATIONAL_PROFILE_ERROR}
        legend={<ChartLegendSizeItem sizeLabel={SOCIAL_FACILITIES_COUNT_UNIT} />}
        selected={selected}
      >
        <ChartSubplotStack>
          <FacilityThresholdBars
            facility="hospitals"
            items={healthcarePlot}
            xDomain={xDomain}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : TooltipContent}
            highlight={busy ? undefined : healthcareHighlight}
            selectedId={activeFacility === 'hospitals' ? activeThreshold : null}
            onItemSelect={selectable ? (id) => onThresholdSelect('hospitals', id) : undefined}
          />
          <FacilityThresholdBars
            facility="schools"
            items={schoolsPlot}
            xDomain={xDomain}
            emptyState={emptyState}
            TooltipContent={busy ? undefined : TooltipContent}
            highlight={busy ? undefined : schoolsHighlight}
            selectedId={activeFacility === 'schools' ? activeThreshold : null}
            onItemSelect={selectable ? (id) => onThresholdSelect('schools', id) : undefined}
          />
        </ChartSubplotStack>
      </ChartSection>
    </ForegroundPanel>
  );
}

function FacilityThresholdBars({
  facility,
  items,
  xDomain,
  emptyState,
  TooltipContent,
  highlight,
  selectedId = null,
  onItemSelect,
}: {
  facility: FacilityType;
  items: BarItem[];
  xDomain: [number, number];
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
        formatValue={facilityCountFormatter}
        ariaLabel={`${SOCIAL_FACILITIES_THRESHOLD_CHART_TITLE} · ${title}`}
        emptyState={emptyState}
        TooltipContent={TooltipContent}
        {...(highlight ?? {})}
        selectedId={selectedId}
        onItemSelect={onItemSelect}
      />
    </ChartSubplot>
  );
}
