import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { RoadsClassChart } from '@/pages/national/exposure/roads/RoadsClassChart';
import { buildRoadsClassRows } from '@/pages/national/exposure/roads/roadsProfile';
import { useRoadsProfile } from '@/pages/national/exposure/roads/useRoadsProfile';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type RoadsClassDetailChartProps = {
  iso3: NationalIso3;
};

/** Class composition for Overview and Detail — same roads profile query. */
export function RoadsClassDetailChart({ iso3 }: RoadsClassDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const profile = useRoadsProfile(iso3, admId, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return null;
  }

  const classRows = data ? buildRoadsClassRows(data.classes) : [];

  return (
    <RoadsClassChart subtitle={placeSubtitle} rows={classRows} busy={isPending} error={isError} />
  );
}
