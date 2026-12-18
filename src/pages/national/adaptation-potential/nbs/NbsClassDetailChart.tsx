import type { ImplementationApproach } from '@/pages/national/adaptation-potential/implementation-approach/implementationApproach';
import {
  isNbsLandUseProfile,
  isNbsShorelineProfile,
  type NbsSeriesDims,
} from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { NbsClassChart } from '@/pages/national/adaptation-potential/nbs/NbsClassChart';
import { NbsCostClassChart } from '@/pages/national/adaptation-potential/nbs/NbsCostClassChart';
import {
  buildNbsLandUseClassRows,
  buildNbsShorelineClassRows,
} from '@/pages/national/adaptation-potential/nbs/nbsProfile';
import { useNbsCostClassProfiles } from '@/pages/national/adaptation-potential/nbs/useNbsCostClassProfiles';
import { useNbsProfile } from '@/pages/national/adaptation-potential/nbs/useNbsProfile';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import type { PlaceCompositionRow } from '@/pages/national/shared/composition/PlaceCompositionChart';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type NbsClassDetailChartProps = {
  iso3: NationalIso3;
  card: NbsCardId;
  /** Session dims from the owning card — avoids cross-card atom subscriptions. */
  dims: NbsSeriesDims;
  /** Land-use or shoreline id when it is a bar. Null for All. */
  selectedCategory?: string | null;
  onCategorySelect?: (id: string) => void;
  /** Clears the class pin to Total (non-cost charts only). */
  onSelectionDismiss?: () => void;
  /**
   * Cost dual-subplot click — writes class + approach. Required when metric
   * is Cost.
   */
  onCostSelect?: (categoryId: string, approach: ImplementationApproach) => void;
};

/** Land-use / shoreline class chart kind for the card. Null when none. */
function nbsClassChartKind(card: NbsCardId): 'land_use' | 'shoreline' | null {
  if (card === NATIONAL_LAYER_IDS.slopeVegetation) {
    return 'land_use';
  }
  if (card === NATIONAL_LAYER_IDS.mangroves) {
    return 'shoreline';
  }
  return null;
}

/**
 * Class comparison for Overview and Detail.
 * Non-cost metrics: single-series composition from the active profile.
 * Cost: dual approach subplots from both approach profiles (class bars).
 */
export function NbsClassDetailChart({
  iso3,
  card,
  dims,
  selectedCategory = null,
  onCategorySelect,
  onSelectionDismiss,
  onCostSelect,
}: NbsClassDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const seriesEnabled = useNationalLayerSeriesEnabled(card);
  const chartKind = nbsClassChartKind(card);
  const isCost = dims.metric === 'implementation_cost';
  const approach = dims.approach ?? 'natural_regeneration';

  const costLadders = useNbsCostClassProfiles(
    card,
    iso3,
    admId,
    { landUse: dims.landUse, shoreline: dims.shoreline },
    seriesEnabled && chartKind != null && isCost,
  );
  const profile = useNbsProfile(
    card,
    iso3,
    admId,
    dims,
    seriesEnabled && chartKind != null && !isCost,
  );

  const placeSubtitle = usePlaceProfileSubtitle(
    iso3,
    pin,
    isCost ? costLadders.placeName : profile.data?.name,
  );

  if (chartKind == null) {
    return null;
  }

  if (isCost) {
    const { isPending, isError } = costLadders;
    if (
      costLadders.landUseRegeneration == null &&
      costLadders.landUsePlanting == null &&
      costLadders.shorelineRegeneration == null &&
      costLadders.shorelinePlanting == null &&
      !isPending &&
      !isError
    ) {
      return null;
    }

    const regeneration =
      chartKind === 'land_use'
        ? costLadders.landUseRegeneration
        : costLadders.shorelineRegeneration;
    const planting =
      chartKind === 'land_use' ? costLadders.landUsePlanting : costLadders.shorelinePlanting;

    return (
      <NbsCostClassChart
        kind={chartKind}
        subtitle={placeSubtitle}
        regeneration={regeneration}
        planting={planting}
        busy={isPending}
        error={isError}
        selectedCategory={selectedCategory}
        selectedApproach={approach}
        onSelect={onCostSelect}
        onClassDismiss={onSelectionDismiss}
      />
    );
  }

  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  // Cost returns above — remaining metrics are Area / Bio / Carbon.
  const nonCostMetric = dims.metric;
  if (nonCostMetric === 'implementation_cost') {
    return null;
  }

  let classRows: PlaceCompositionRow[] = [];
  if (data != null && isNbsLandUseProfile(data)) {
    classRows = buildNbsLandUseClassRows(data.classes, nonCostMetric);
  } else if (data != null && isNbsShorelineProfile(data)) {
    classRows = buildNbsShorelineClassRows(data.classes, nonCostMetric);
  }

  return (
    <NbsClassChart
      kind={chartKind}
      metric={nonCostMetric}
      subtitle={placeSubtitle}
      rows={classRows}
      busy={isPending}
      error={isError}
      selectedId={selectedCategory}
      onCategorySelect={onCategorySelect}
      onSelectionDismiss={onSelectionDismiss}
    />
  );
}
