import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import {
  POPULATION_AGE_BANDS,
  POPULATION_AGE_CHART_EMPTY,
  POPULATION_AGE_CHART_TITLE,
  POPULATION_AGE_SHARE_EMPTY,
  populationSizeLegendLabel,
} from '@/pages/national/exposure/population/populationCopy';
import {
  buildPopulationAgeRows,
  populationAgePendingSlots,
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
import { useCompositionMarkState } from '@/pages/national/shared/composition/useCompositionMarkState';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
  peoplePercentFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import {
  nextCategorySelection,
  resolveCategoryPartitionSelection,
} from '@/pages/national/shared/series/nextCategorySelection';

const AGE_PENDING_SLOTS = populationAgePendingSlots();
const WHOLE_ID = 'total' as const;

type PopulationAgeChartProps = {
  /** Same place line as the profile header, e.g. ``Kenya · Admin 0``. */
  subtitle: string;
  rows: readonly PlaceCompositionRow[];
  /** Published total. Null drops every share. */
  total: number | null;
  busy: boolean;
  error: boolean;
};

/**
 * Age bands for one place. Overview and map detail share this component.
 * Caption toggles Share (default) and Compare. Compare follows Absolute /
 * Percentage; Share is part-of-whole from absolute counts. Center Total is
 * emphasized only on the layer whole. Off-chart groups (Female, Male,
 * Females 15–49, …) show Selected None — not Total. Sex owns childbearing.
 * A missing band drops that bar only. A null total draws no percentage bars.
 */
export function PopulationAgeChart({
  subtitle,
  rows,
  total,
  busy,
  error,
}: PopulationAgeChartProps) {
  const { displayMode, populationGroup, setPopulationGroup } = usePopulationLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();
  const isPercentage = showBars && displayMode === 'percentage';
  const shareBlocked = isPercentage && total == null && rows.length > 0;
  const showPercentBars = isPercentage && total != null;
  const selectAgeBand = (id: string) =>
    setPopulationGroup(nextCategorySelection(populationGroup, id, WHOLE_ID));

  const selection = resolveCategoryPartitionSelection({
    current: populationGroup,
    partIds: POPULATION_AGE_BANDS,
    wholeId: WHOLE_ID,
  });
  const selectedId = selection.kind === 'part' ? selection.id : null;
  const clearToTotal = selection.kind !== 'whole' ? () => setPopulationGroup(WHOLE_ID) : undefined;

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(total, rows, compactPeopleFormatter, PROFILE_PENDING_VALUE);

  return (
    <PlaceCompositionChart
      title={POPULATION_AGE_CHART_TITLE}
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
      rows={shareBlocked ? [] : rows}
      pendingSlots={AGE_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={isPercentage}
      sizeLabel={populationSizeLegendLabel(isPercentage)}
      emptyMessage={shareBlocked ? POPULATION_AGE_SHARE_EMPTY : POPULATION_AGE_CHART_EMPTY}
      formatBarEnd={showPercentBars ? peoplePercentFormatter : compactPeopleFormatter}
      formatTooltipValue={showPercentBars ? peoplePercentFormatter : peopleCountFormatter}
      formatShareCount={showPercentBars ? compactPeopleFormatter : undefined}
      selectedId={selectedId}
      onCategorySelect={selectAgeBand}
      onSelectionDismiss={clearToTotal}
      selectionDismissLabel="Show total"
      selectionEmptyLabel={selection.kind === 'whole' ? 'Total' : undefined}
    />
  );
}

/**
 * Age-band chart for the opaque detail pane.
 * Owns busy / empty for the place — no separate profile tile.
 */
export function PopulationAgeDetailChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const profile = usePopulationProfile(iso3, admId, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const subtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  const ages = data ? buildPopulationAgeRows(data.groups) : { rows: [], total: null };

  return (
    <PopulationAgeChart
      subtitle={subtitle}
      rows={ages.rows}
      total={ages.total}
      busy={isPending}
      error={isError}
    />
  );
}
