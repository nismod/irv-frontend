import { isRiverNetworkProfile } from '@/pages/national/adaptation-potential/flood/fetchFlood';
import { FloodClassChart } from '@/pages/national/adaptation-potential/flood/FloodClassChart';
import { buildFloodUrbanisationClassRows } from '@/pages/national/adaptation-potential/flood/floodProfile';
import { useFloodProfile } from '@/pages/national/adaptation-potential/flood/useFloodProfile';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

/**
 * River urbanisation composition for Overview and Detail.
 * Chart + card own the class pin; there is no separate profile tile.
 */
export function FloodUrbanisationDetailChart({ iso3 }: { iso3: NationalIso3 }) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const profile = useFloodProfile(NATIONAL_LAYER_IDS.riverNetworkContext, iso3, admId, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  const classRows =
    data != null && isRiverNetworkProfile(data)
      ? buildFloodUrbanisationClassRows(data.urbanisation_class)
      : [];

  return (
    <FloodClassChart subtitle={placeSubtitle} rows={classRows} busy={isPending} error={isError} />
  );
}
