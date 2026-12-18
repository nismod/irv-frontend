import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';
import { StatCell } from '@/lib/playfair/figure/StatCell';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  RiskPopulationProfile,
  RiskPopulationWealthProfile,
} from '@/pages/national/risk/population/fetchRiskPopulation';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  RISK_POPULATION_PEOPLE_UNIT,
  RISK_POPULATION_PROFILE_UNIT,
  RISK_POPULATION_QUINTILE_CHART_EMPTY,
  RISK_POPULATION_QUINTILE_CHART_TITLE,
  riskPopulationGroupLabel,
  riskPopulationMetricLabel,
} from '@/pages/national/risk/population/riskPopulationCopy';
import {
  buildRiskPopulationBottom40Metric,
  buildRiskPopulationQuintileRows,
  riskPopulationBottom40PendingMetric,
  riskPopulationQuintilePendingSlots,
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
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import {
  wealthQuintileCompositionPaintOrder,
  withWealthQuintileSegmentColors,
} from '@/pages/national/shared/composition/wealthQuintileCompositionPaint';
import {
  WEALTH_BOTTOM_40_INFO,
  WEALTH_QUINTILE_IDS,
} from '@/pages/national/shared/controls/wealthGroups';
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
import { isCategoryOptionId } from '@/pages/national/shared/series/nextCategorySelection';

const formatTooltipValue = tooltipValueWithUnit(peopleCountFormatter, RISK_POPULATION_PEOPLE_UNIT);

const BOTTOM_40_LABEL = riskPopulationGroupLabel('wealth', 'bottom_40');

function isWealthProfile(data: RiskPopulationProfile): data is RiskPopulationWealthProfile {
  return 'bottom_40' in data.groups;
}

type RiskPopulationQuintileChartProps = {
  /** Defaults to `RISK_POPULATION_QUINTILE_CHART_TITLE` (same on overview and detail). */
  title?: string;
  /** Place, admin level, and the risk metric these bars follow. */
  subtitle: string;
  /** Poorest first — doughnut matches Mix; bars reverse so Richest is at the top. */
  rows: readonly PlaceCompositionRow[];
  /**
   * Poorest 40% off-ladder StatCell. Writes `wealthGroup` only (no Layer
   * flip). Not a segment — leave via a quintile bar or the card select.
   */
  bottom40?: RiskPopulationOffLadderMetric;
  busy: boolean;
  error: boolean;
};

/**
 * q1–q5 wealth split for one place. Caption toggles Share (default) and
 * Compare. Doughnut / Mix: Poorest → Richest. Compare bars: Richest at the
 * top. Colours follow the Mix ladder. Optional `bottom40` mounts a selectable
 * inline StatCell (Exposure Sex / childbearing pattern) — click sets
 * `bottom_40`; leave via a quintile bar or the card control (no Layer flip).
 * No whole-state segment id — Share center is a fixed place-total readout
 * (q1–q5 sum). Compare stays in people.
 */
export function RiskPopulationQuintileChart({
  title = RISK_POPULATION_QUINTILE_CHART_TITLE,
  subtitle,
  rows,
  bottom40,
  busy,
  error,
}: RiskPopulationQuintileChartProps) {
  const { wealthGroup, setWealthGroup } = useRiskPopulationLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();

  const mixOrderRows = withWealthQuintileSegmentColors(rows);
  const paintRows = wealthQuintileCompositionPaintOrder(mixOrderRows, showBars);
  const pendingSlots = wealthQuintileCompositionPaintOrder(
    riskPopulationQuintilePendingSlots(),
    showBars,
  );
  const onBottom40 = wealthGroup === 'bottom_40';
  const selectedId = !onBottom40 ? wealthGroup : null;

  const selectBottom40 = bottom40 != null && !busy ? () => setWealthGroup('bottom_40') : undefined;

  const bottom40Value =
    busy || error ? PROFILE_PENDING_VALUE : (bottom40?.valueText ?? NO_DATA_LABEL);
  const showBottom40Share = bottom40 != null && !busy && !(error && bottom40.valueText == null);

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
      center={<CompositionDoughnutCenter label="Total" value={centerValue} />}
      figures={
        bottom40 != null ? (
          <dl className="m-0 w-fit">
            <StatCell
              layout="inline"
              label={BOTTOM_40_LABEL}
              info={WEALTH_BOTTOM_40_INFO}
              value={bottom40Value}
              unit={profileFigureUnit(
                RISK_POPULATION_PROFILE_UNIT,
                showBottom40Share ? bottom40.valueText : null,
              )}
              delta={
                showBottom40Share && bottom40.shareText != null ? (
                  <TypeText as="span" step="meta" emphasis="muted" tabular>
                    {bottom40.shareText}
                  </TypeText>
                ) : undefined
              }
              emphasized={onBottom40}
              onLabelSelect={selectBottom40}
            />
          </dl>
        ) : undefined
      }
      rows={paintRows}
      pendingSlots={pendingSlots}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={RISK_POPULATION_PEOPLE_UNIT}
      emptyMessage={RISK_POPULATION_QUINTILE_CHART_EMPTY}
      formatBarEnd={compactPeopleFormatter}
      formatTooltipValue={formatTooltipValue}
      selectedId={selectedId}
      onCategorySelect={(id) => {
        if (isCategoryOptionId(id, WEALTH_QUINTILE_IDS)) {
          setWealthGroup(id);
        }
      }}
      selectionEmptyLabel={onBottom40 ? BOTTOM_40_LABEL : undefined}
    />
  );
}

/**
 * Wealth-quintile composition (+ Poorest 40% StatCell) for the opaque detail
 * pane. Wealth layer only. Owns busy / empty for the place — no profile tile.
 */
export function RiskPopulationCompositionDetailChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { riskMetric } = useRiskPopulationLayerControls();

  const wealthProfile = useRiskPopulationProfile(iso3, admId, 'wealth', riskMetric, true);
  const wealth =
    wealthProfile.data != null &&
    wealthProfile.data.adm_id === admId &&
    isWealthProfile(wealthProfile.data)
      ? wealthProfile.data
      : null;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, wealth?.name);
  const subtitle = chartSubtitle(placeSubtitle, riskPopulationMetricLabel(riskMetric));
  const chartPending = wealth == null && (wealthProfile.isPending || wealthProfile.isFetching);
  const chartError = wealth == null && wealthProfile.isError;

  if (wealth == null && !chartPending && !chartError) {
    return null;
  }

  const bottom40 = wealth
    ? buildRiskPopulationBottom40Metric(wealth.groups)
    : riskPopulationBottom40PendingMetric();

  return (
    <RiskPopulationQuintileChart
      subtitle={subtitle}
      rows={wealth ? buildRiskPopulationQuintileRows(wealth.groups) : []}
      bottom40={bottom40}
      busy={chartPending}
      error={chartError}
    />
  );
}
