import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { StatCell } from '@/lib/playfair/figure/StatCell';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  POPULATION_CHILDBEARING_CELL_LABEL,
  POPULATION_CHILDBEARING_INFO,
} from '@/pages/national/exposure/population/populationCopy';
import type {
  RiskPopulationDemographicProfile,
  RiskPopulationProfile,
} from '@/pages/national/risk/population/fetchRiskPopulation';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  RISK_POPULATION_PEOPLE_UNIT,
  RISK_POPULATION_PROFILE_UNIT,
  RISK_POPULATION_SEX_CHART_EMPTY,
  RISK_POPULATION_SEX_CHART_TITLE,
  RISK_POPULATION_SEX_GROUPS,
  riskPopulationMetricLabel,
} from '@/pages/national/risk/population/riskPopulationCopy';
import {
  buildRiskPopulationChildbearingMetric,
  buildRiskPopulationSexRows,
  riskPopulationChildbearingPendingMetric,
  riskPopulationSexPendingSlots,
  type RiskPopulationOffLadderMetric,
} from '@/pages/national/risk/population/riskPopulationProfile';
import { useRiskPopulationProfile } from '@/pages/national/risk/population/useRiskPopulationProfile';
import {
  compositionCenterTotal,
  CompositionDoughnutCenter,
} from '@/pages/national/shared/composition/CompositionDoughnutCenter';
import {
  PlaceCompositionChart,
  type PlaceCompositionRow,
} from '@/pages/national/shared/composition/PlaceCompositionChart';
import { withDemographicSexColors } from '@/pages/national/shared/composition/sexCompositionPaint';
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { chartSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
  profileFigureUnit,
} from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import {
  nextCategorySelection,
  resolveCategoryPartitionSelection,
} from '@/pages/national/shared/series/nextCategorySelection';

const SEX_PENDING_SLOTS = riskPopulationSexPendingSlots();
const WHOLE_ID = 'total' as const;
const formatTooltipValue = tooltipValueWithUnit(peopleCountFormatter, RISK_POPULATION_PEOPLE_UNIT);

function isDemographicProfile(
  data: RiskPopulationProfile,
): data is RiskPopulationDemographicProfile {
  return 'total' in data.groups;
}

type RiskPopulationSexChartProps = {
  /** Defaults to `RISK_POPULATION_SEX_CHART_TITLE` (same on overview and detail). */
  title?: string;
  /** Place, admin level, and the risk metric these bars follow. */
  subtitle: string;
  /**
   * Females 15–49 off-ladder StatCell. Writes `populationGroup` only (no
   * Layer flip). Omit when the metric is unavailable.
   */
  childbearing?: RiskPopulationOffLadderMetric;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
};

/**
 * Female / Male for one place. Caption toggles Compare (default) and Share —
 * bars-first for a binary split. Compare stays in people. Share is
 * part-of-whole from absolute counts. Center Total is the layer whole.
 * Optional `childbearing` mounts a selectable inline StatCell (Exposure
 * Population pattern) — overlaps Female and Working-age, so it is not a bar.
 * Clicks write the demographic group.
 * Segment fills use `DEMOGRAPHIC_SEX_COLOR` (Female yellow / Male purple).
 */
export function RiskPopulationSexChart({
  title = RISK_POPULATION_SEX_CHART_TITLE,
  subtitle,
  childbearing,
  rows,
  busy,
  error,
}: RiskPopulationSexChartProps) {
  const { populationGroup, setPopulationGroup } = useRiskPopulationLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState('bars');
  const paintRows = withDemographicSexColors(rows);
  const onChildbearing = populationGroup === 'childbearing';
  const selectSex = (id: string) =>
    setPopulationGroup(nextCategorySelection(populationGroup, id, WHOLE_ID));

  const selection = resolveCategoryPartitionSelection({
    current: populationGroup,
    partIds: RISK_POPULATION_SEX_GROUPS,
    wholeId: WHOLE_ID,
  });
  const selectedId = selection.kind === 'part' ? selection.id : null;
  const clearToTotal = selection.kind !== 'whole' ? () => setPopulationGroup(WHOLE_ID) : undefined;
  const selectionEmptyLabel = selection.kind === 'whole' ? 'Total' : undefined;
  const selectionOutsideLabel = onChildbearing ? POPULATION_CHILDBEARING_CELL_LABEL : null;

  const selectChildbearing =
    childbearing != null && !busy
      ? () => setPopulationGroup(onChildbearing ? WHOLE_ID : 'childbearing')
      : undefined;

  const childbearingValue =
    busy || error ? PROFILE_PENDING_VALUE : (childbearing?.valueText ?? NO_DATA_LABEL);
  const showChildbearingShare =
    childbearing != null && !busy && !(error && childbearing.valueText == null);

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(null, paintRows, compactPeopleFormatter, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={title}
      subtitle={subtitle}
      mark={compositionMark}
      markCaption={
        <CompositionMarkCaption
          label={markCaption.label}
          ariaLabel={markCaption.ariaLabel}
          pressed={showBars}
          onClick={toggle}
        />
      }
      center={
        <CompositionDoughnutCenter
          label="Total"
          value={centerValue}
          wholeEmphasized={selection.kind === 'whole'}
          onDismiss={clearToTotal}
          dismissLabel="Show total"
        />
      }
      figures={
        childbearing != null ? (
          <dl className="m-0 w-fit">
            <StatCell
              layout="inline"
              label={POPULATION_CHILDBEARING_CELL_LABEL}
              info={POPULATION_CHILDBEARING_INFO}
              value={childbearingValue}
              unit={profileFigureUnit(
                RISK_POPULATION_PROFILE_UNIT,
                showChildbearingShare ? childbearing.valueText : null,
              )}
              delta={
                showChildbearingShare && childbearing.shareText != null ? (
                  <TypeText as="span" step="meta" emphasis="muted" tabular>
                    {childbearing.shareText}
                  </TypeText>
                ) : undefined
              }
              emphasized={onChildbearing}
              onLabelSelect={selectChildbearing}
            />
          </dl>
        ) : undefined
      }
      rows={paintRows}
      pendingSlots={SEX_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={RISK_POPULATION_PEOPLE_UNIT}
      emptyMessage={RISK_POPULATION_SEX_CHART_EMPTY}
      formatBarEnd={compactPeopleFormatter}
      formatTooltipValue={formatTooltipValue}
      selectedId={selectedId}
      onCategorySelect={selectSex}
      onSelectionDismiss={clearToTotal}
      selectionDismissLabel="Show total"
      selectionEmptyLabel={selectionEmptyLabel}
      selectionOutsideLabel={selectionOutsideLabel}
    />
  );
}

/**
 * Female / Male (+ childbearing StatCell) for the opaque detail pane.
 * Owns busy / empty for the place — no separate profile tile.
 */
export function RiskPopulationSexDetailChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { riskMetric } = useRiskPopulationLayerControls();

  const demographicProfile = useRiskPopulationProfile(
    iso3,
    admId,
    'demographics',
    riskMetric,
    true,
  );
  const demographic =
    demographicProfile.data != null &&
    demographicProfile.data.adm_id === admId &&
    isDemographicProfile(demographicProfile.data)
      ? demographicProfile.data
      : null;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, demographic?.name);
  const subtitle = chartSubtitle(placeSubtitle, riskPopulationMetricLabel(riskMetric));
  const chartPending =
    demographic == null && (demographicProfile.isPending || demographicProfile.isFetching);
  const chartError = demographic == null && demographicProfile.isError;

  if (demographic == null && !chartPending && !chartError) {
    return null;
  }

  const childbearing = demographic
    ? buildRiskPopulationChildbearingMetric(demographic.groups)
    : riskPopulationChildbearingPendingMetric();

  return (
    <RiskPopulationSexChart
      subtitle={subtitle}
      childbearing={childbearing}
      rows={demographic ? buildRiskPopulationSexRows(demographic.groups) : []}
      busy={chartPending}
      error={chartError}
    />
  );
}
