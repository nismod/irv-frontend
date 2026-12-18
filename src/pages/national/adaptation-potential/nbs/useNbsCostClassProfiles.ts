import {
  isNbsLandUseProfile,
  isNbsShorelineProfile,
  type NbsLandUseClasses,
  type NbsSeriesDims,
  type NbsShorelineClasses,
} from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import { useNbsProfile } from '@/pages/national/adaptation-potential/nbs/useNbsProfile';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

type NbsCostClassScope = Pick<NbsSeriesDims, 'landUse' | 'shoreline'>;

function settledAdm<T extends { adm_id: string }>(
  data: T | undefined,
  admId: string,
): T | undefined {
  return data != null && data.adm_id === admId ? data : undefined;
}

/**
 * Both planting-approach cost profiles for one place.
 * One response only returns `classes` for its approach — the dual-subplot
 * cost chart needs both ladders (Facility×Mode is bagged; NBS cost is not).
 * `scope` is the session class that scopes each scoreboard; class ladders
 * still cover every non-total band.
 *
 * A side that errors with no data is settled (null ladder), not forever-busy.
 * Chart paints whatever ladders arrived; failed approach stays null bars.
 */
export function useNbsCostClassProfiles(
  card: NbsCardId,
  iso3: NationalIso3,
  admId: string,
  scope: NbsCostClassScope,
  enabled: boolean,
) {
  const regeneration = useNbsProfile(
    card,
    iso3,
    admId,
    {
      metric: 'implementation_cost',
      approach: 'natural_regeneration',
      ...scope,
    },
    enabled,
  );
  const planting = useNbsProfile(
    card,
    iso3,
    admId,
    {
      metric: 'implementation_cost',
      approach: 'native_planting',
      ...scope,
    },
    enabled,
  );

  const regenerationData = settledAdm(regeneration.data, admId);
  const plantingData = settledAdm(planting.data, admId);

  const regenerationSettled = regenerationData != null || regeneration.isError;
  const plantingSettled = plantingData != null || planting.isError;

  const isError =
    regenerationData == null && plantingData == null && regeneration.isError && planting.isError;
  const isPending = enabled && (!regenerationSettled || !plantingSettled) && !isError;

  let landUseRegeneration: NbsLandUseClasses | undefined;
  let landUsePlanting: NbsLandUseClasses | undefined;
  let shorelineRegeneration: NbsShorelineClasses | undefined;
  let shorelinePlanting: NbsShorelineClasses | undefined;
  let placeName: string | undefined;

  if (regenerationData != null && isNbsLandUseProfile(regenerationData)) {
    landUseRegeneration = regenerationData.classes;
    placeName = regenerationData.name;
  } else if (regenerationData != null && isNbsShorelineProfile(regenerationData)) {
    shorelineRegeneration = regenerationData.classes;
    placeName = regenerationData.name;
  }

  if (plantingData != null && isNbsLandUseProfile(plantingData)) {
    landUsePlanting = plantingData.classes;
    placeName ??= plantingData.name;
  } else if (plantingData != null && isNbsShorelineProfile(plantingData)) {
    shorelinePlanting = plantingData.classes;
    placeName ??= plantingData.name;
  }

  return {
    landUseRegeneration,
    landUsePlanting,
    shorelineRegeneration,
    shorelinePlanting,
    placeName,
    isPending,
    isError,
  };
}
