import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { StatCell } from '@/lib/playfair/figure/StatCell';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import {
  POPULATION_AGE_SHARE_EMPTY,
  POPULATION_CHILDBEARING_CELL_LABEL,
  POPULATION_CHILDBEARING_INFO,
  POPULATION_SEX_CHART_EMPTY,
  POPULATION_SEX_CHART_TITLE,
  POPULATION_SEX_GROUPS,
  populationSizeLegendLabel,
} from '@/pages/national/exposure/population/populationCopy';
import {
  buildPopulationChildbearingMetric,
  buildPopulationSexRows,
  populationChildbearingPendingMetric,
  populationSexPendingSlots,
  type PopulationChildbearingMetric,
} from '@/pages/national/exposure/population/populationProfile';
import { usePopulationProfile } from '@/pages/national/exposure/population/usePopulationProfile';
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
  peoplePercentFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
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

const SEX_PENDING_SLOTS = populationSexPendingSlots();
const WHOLE_ID = 'total' as const;
const PEOPLE_UNIT = 'people';

type PopulationSexChartProps = {
  /** Same place line as the profile header, e.g. ``Kenya · Admin 0``. */
  subtitle: string;
  /**
   * Detail-only Females 15–49 figure before the encoding legend.
   * Omit on Overview —
   * the scoreboard already shows Total + childbearing.
   */
  childbearing?: PopulationChildbearingMetric;
  rows: readonly PlaceCompositionRow[];
  /** Published total. Null drops every share. */
  total: number | null;
  busy: boolean;
  error: boolean;
};

/**
 * Female / Male for one place. Caption toggles Compare (default) and Share —
 * bars-first for a binary split. Compare follows Absolute / Percentage; Share
 * is part-of-whole from absolute counts. Center Total is the layer whole.
 * Optional `childbearing` mounts a selectable inline StatCell (Facility Count
 * pattern) — off-ladder because the group overlaps Female and Working-age.
 * When childbearing is selected, Selected shows that label with dismiss → Total.
 * Segment fills use `DEMOGRAPHIC_SEX_COLOR` (Female yellow / Male purple).
 */
export function PopulationSexChart({
  subtitle,
  childbearing,
  rows,
  total,
  busy,
  error,
}: PopulationSexChartProps) {
  const { displayMode, populationGroup, setPopulationGroup } = usePopulationLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState('bars');
  const isPercentage = showBars && displayMode === 'percentage';
  const shareBlocked = isPercentage && total == null && rows.length > 0;
  const showPercentBars = isPercentage && total != null;
  const paintRows = withDemographicSexColors(rows);
  const onChildbearing = populationGroup === 'childbearing';
  const selectSex = (id: string) =>
    setPopulationGroup(nextCategorySelection(populationGroup, id, WHOLE_ID));

  const selection = resolveCategoryPartitionSelection({
    current: populationGroup,
    partIds: POPULATION_SEX_GROUPS,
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
      : compositionCenterTotal(total, paintRows, compactPeopleFormatter, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={POPULATION_SEX_CHART_TITLE}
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
                PEOPLE_UNIT,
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
      rows={shareBlocked ? [] : paintRows}
      pendingSlots={SEX_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={isPercentage}
      sizeLabel={populationSizeLegendLabel(isPercentage)}
      emptyMessage={shareBlocked ? POPULATION_AGE_SHARE_EMPTY : POPULATION_SEX_CHART_EMPTY}
      formatBarEnd={showPercentBars ? peoplePercentFormatter : compactPeopleFormatter}
      formatTooltipValue={showPercentBars ? peoplePercentFormatter : peopleCountFormatter}
      formatShareCount={showPercentBars ? compactPeopleFormatter : undefined}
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
export function PopulationSexDetailChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const profile = usePopulationProfile(iso3, admId, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const subtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  const sexes = data ? buildPopulationSexRows(data.groups) : { rows: [], total: null };
  const childbearing = data
    ? buildPopulationChildbearingMetric(data.groups)
    : populationChildbearingPendingMetric();

  return (
    <PopulationSexChart
      subtitle={subtitle}
      childbearing={childbearing}
      rows={sexes.rows}
      total={sexes.total}
      busy={isPending}
      error={isError}
    />
  );
}
