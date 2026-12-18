import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { StatCell } from '@/lib/playfair/figure/StatCell';
import { mapInlineUnit } from '@/lib/playfair/legend/panel/choroplethLegendUnits';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type { FacilityCard } from '@/pages/national/exposure/facility/facilityCard';
import {
  FACILITY_COUNT_CELL_LABEL,
  FACILITY_COUNT_UNIT_LABEL,
  FACILITY_RATE_BY_GROUP_CHART_EMPTY,
  FACILITY_RATE_BY_GROUP_CHART_TITLE,
  FACILITY_RATE_GROUPS,
  facilityCountCellInfo,
  facilitySliceUnit,
} from '@/pages/national/exposure/facility/facilityCopy';
import { facilityRateFormatter } from '@/pages/national/exposure/facility/facilityFormat';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import {
  buildFacilityCountProfileCell,
  buildFacilityRateGroupRows,
  facilityCountProfilePendingCell,
  facilityRateGroupPendingSlots,
} from '@/pages/national/exposure/facility/facilityProfile';
import { useFacilityProfile } from '@/pages/national/exposure/facility/useFacilityProfile';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
} from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const RATE_PENDING_SLOTS = facilityRateGroupPendingSlots();
const RATE_SIZE_LABEL = facilitySliceUnit('per_100k');

type FacilityRateByGroupChartProps = {
  /** Same place line as the profile header, e.g. ``Kenya · Admin 0``. */
  subtitle: string;
  /**
   * Formatted place-absolute Facility Count (pending glyph, figure, or
   * no-data). Session population group does not change this; dens live on
   * the bars. The chart builds the selectable inline StatCell itself.
   */
  countValue: string;
  /** Tip for Facility Count (country vs region from the detail pin). */
  countInfo: string;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
  metric: FacilityMetric;
  populationGroup: DemographicGroup;
  onMetricChange: (metric: FacilityMetric) => void;
  onPopulationGroupChange: (group: DemographicGroup) => void;
};

/**
 * Per-100K rates for every demographic group at the profiled place.
 * Always rate bars. Inline Facility Count metric is place-absolute (detail
 * no longer mounts a National Profile). Idle Selected / emphasized count
 * label is the count metric home; a pin means Per 100K for that group
 * (including Total). Bar re-click, Selected dismiss, or clicking the count
 * label (when on a rate pin) clears back to count.
 */
export function FacilityRateByGroupChart({
  subtitle,
  countValue,
  countInfo,
  rows,
  busy,
  error,
  metric,
  populationGroup,
  onMetricChange,
  onPopulationGroupChange,
}: FacilityRateByGroupChartProps) {
  const onCountMetric = metric === 'count';
  const rateSelected =
    metric === 'per_100k' && isCategoryOptionId(populationGroup, FACILITY_RATE_GROUPS);

  const clearToCount = () => onMetricChange('count');
  const selectGroup = (id: string) => {
    if (!isCategoryOptionId(id, FACILITY_RATE_GROUPS)) {
      return;
    }
    // Re-click the active rate pin → count metric (idle Selected home).
    if (metric === 'per_100k' && id === populationGroup) {
      onMetricChange('count');
      return;
    }
    onMetricChange('per_100k');
    onPopulationGroupChange(id);
  };

  return (
    <PlaceCompositionChart
      title={FACILITY_RATE_BY_GROUP_CHART_TITLE}
      subtitle={subtitle}
      figures={
        <dl className="m-0 w-fit">
          <StatCell
            layout="inline"
            label={FACILITY_COUNT_CELL_LABEL}
            info={countInfo}
            value={countValue}
            unit={FACILITY_COUNT_UNIT_LABEL}
            emphasized={onCountMetric}
            // Same home as Selected dismiss — only a control while on a rate pin.
            onLabelSelect={!onCountMetric ? clearToCount : undefined}
          />
        </dl>
      }
      rows={rows}
      pendingSlots={RATE_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={RATE_SIZE_LABEL}
      emptyMessage={FACILITY_RATE_BY_GROUP_CHART_EMPTY}
      formatBarEnd={facilityRateFormatter}
      formatTooltipValue={tooltipValueWithUnit(
        facilityRateFormatter,
        mapInlineUnit(RATE_SIZE_LABEL),
      )}
      selectedId={rateSelected ? populationGroup : null}
      onCategorySelect={selectGroup}
      onSelectionDismiss={clearToCount}
      selectionDismissLabel={`Show ${FACILITY_COUNT_CELL_LABEL}`}
      selectionEmptyLabel={FACILITY_COUNT_CELL_LABEL}
    />
  );
}

type FacilityRateByGroupDetailChartProps = {
  card: FacilityCard;
  iso3: NationalIso3;
  metric: FacilityMetric;
  populationGroup: DemographicGroup;
  onMetricChange: (metric: FacilityMetric) => void;
  onPopulationGroupChange: (group: DemographicGroup) => void;
};

/**
 * Rate composition for opaque facility detail. One profile query feeds rate
 * bars and the formatted Facility Count value for the inline metric.
 */
export function FacilityRateByGroupDetailChart({
  card,
  iso3,
  metric,
  populationGroup,
  onMetricChange,
  onPopulationGroupChange,
}: FacilityRateByGroupDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const profile = useFacilityProfile(card, iso3, admId, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  const countCell = data
    ? buildFacilityCountProfileCell(data.count)
    : facilityCountProfilePendingCell();
  const rateRows = data ? buildFacilityRateGroupRows(data.per_100k) : [];
  const countValue = isPending ? PROFILE_PENDING_VALUE : (countCell.valueText ?? NO_DATA_LABEL);

  return (
    <FacilityRateByGroupChart
      subtitle={placeSubtitle}
      countValue={countValue}
      countInfo={facilityCountCellInfo(pin != null)}
      rows={rateRows}
      busy={isPending}
      error={isError}
      metric={metric}
      populationGroup={populationGroup}
      onMetricChange={onMetricChange}
      onPopulationGroupChange={onPopulationGroupChange}
    />
  );
}
