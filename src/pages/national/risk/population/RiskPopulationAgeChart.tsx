import { CompositionMarkCaption } from '@/lib/playfair/charts/band/bar/CompositionMarkCaption';
import { tooltipValueWithUnit } from '@/lib/playfair/charts/tooltip/presets/tooltipValueWithUnit';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import type {
  RiskPopulationDemographicProfile,
  RiskPopulationProfile,
} from '@/pages/national/risk/population/fetchRiskPopulation';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  RISK_POPULATION_AGE_BANDS,
  RISK_POPULATION_AGE_CHART_EMPTY,
  RISK_POPULATION_AGE_CHART_TITLE,
  RISK_POPULATION_PEOPLE_UNIT,
  riskPopulationMetricLabel,
} from '@/pages/national/risk/population/riskPopulationCopy';
import {
  buildRiskPopulationAgeRows,
  riskPopulationAgePendingSlots,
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
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { chartSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import { PROFILE_PENDING_VALUE } from '@/pages/national/shared/profile/profileCellLabels';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import {
  nextCategorySelection,
  resolveCategoryPartitionSelection,
} from '@/pages/national/shared/series/nextCategorySelection';

function isDemographicProfile(
  data: RiskPopulationProfile,
): data is RiskPopulationDemographicProfile {
  return 'total' in data.groups;
}

const AGE_PENDING_SLOTS = riskPopulationAgePendingSlots();
const WHOLE_ID = 'total' as const;
const formatTooltipValue = tooltipValueWithUnit(peopleCountFormatter, RISK_POPULATION_PEOPLE_UNIT);

type RiskPopulationAgeChartProps = {
  /** Defaults to `RISK_POPULATION_AGE_CHART_TITLE` (same on overview and detail). */
  title?: string;
  /** Place, admin level, and the risk metric these bars follow. */
  subtitle: string;
  rows: readonly PlaceCompositionRow[];
  busy: boolean;
  error: boolean;
};

/**
 * Age bands for the same place as the demographic figures. Caption toggles
 * Share (default) and Compare. Youngest at the top. Compare stays in people —
 * there is no percentage axis. Share is part-of-whole from absolute counts.
 * Center Total is emphasized only on the layer whole; off-chart groups show
 * Selected None. A missing band keeps its label and draws no bar. A band
 * click writes the map selection.
 */
export function RiskPopulationAgeChart({
  title = RISK_POPULATION_AGE_CHART_TITLE,
  subtitle,
  rows,
  busy,
  error,
}: RiskPopulationAgeChartProps) {
  const { populationGroup, setPopulationGroup } = useRiskPopulationLayerControls();
  const { compositionMark, markCaption, showBars, toggle } = useCompositionMarkState();
  const selectAgeBand = (id: string) =>
    setPopulationGroup(nextCategorySelection(populationGroup, id, WHOLE_ID));

  const selection = resolveCategoryPartitionSelection({
    current: populationGroup,
    partIds: RISK_POPULATION_AGE_BANDS,
    wholeId: WHOLE_ID,
  });
  const selectedId = selection.kind === 'part' ? selection.id : null;
  const clearToTotal = selection.kind !== 'whole' ? () => setPopulationGroup(WHOLE_ID) : undefined;

  const centerValue =
    busy || error
      ? PROFILE_PENDING_VALUE
      : compositionCenterTotal(null, rows, compactPeopleFormatter, PROFILE_PENDING_VALUE);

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
      rows={rows}
      pendingSlots={AGE_PENDING_SLOTS}
      busy={busy}
      error={error}
      isPercentage={false}
      sizeLabel={RISK_POPULATION_PEOPLE_UNIT}
      emptyMessage={RISK_POPULATION_AGE_CHART_EMPTY}
      formatBarEnd={compactPeopleFormatter}
      formatTooltipValue={formatTooltipValue}
      selectedId={selectedId}
      onCategorySelect={selectAgeBand}
      onSelectionDismiss={clearToTotal}
      selectionDismissLabel="Show total"
      selectionEmptyLabel={selection.kind === 'whole' ? 'Total' : undefined}
    />
  );
}

/**
 * Age composition for the opaque detail pane — Demographics peer with Sex.
 * Owns busy / empty for the place — no separate profile tile.
 */
export function RiskPopulationAgeDetailChart({ iso3 }: { iso3: NationalIso3 }) {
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

  return (
    <RiskPopulationAgeChart
      subtitle={subtitle}
      rows={demographic ? buildRiskPopulationAgeRows(demographic.groups) : []}
      busy={chartPending}
      error={chartError}
    />
  );
}
