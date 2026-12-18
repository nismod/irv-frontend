import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { directDamageHazardLabel } from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { DirectDamageInfrastructureChart } from '@/pages/national/risk/infrastructure-network/DirectDamageInfrastructureChart';
import { buildDirectDamageInfrastructureRows } from '@/pages/national/risk/infrastructure-network/directDamageProfile';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageProfile } from '@/pages/national/risk/infrastructure-network/useDirectDamageProfile';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { chartSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type DirectDamageInfrastructureDetailChartProps = {
  iso3: NationalIso3;
};

/**
 * Roads vs Rail EAD for Overview and Detail when hazard is Flooding.
 * Fetches both network profiles for the current place; click selects type.
 */
export function DirectDamageInfrastructureDetailChart({
  iso3,
}: DirectDamageInfrastructureDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { hazard } = useInfrastructureNetworkRiskControls();
  const enabled = hazard === 'river_flood';
  const road = useDirectDamageProfile(iso3, admId, hazard, 'road', enabled);
  const rail = useDirectDamageProfile(iso3, admId, hazard, 'rail', enabled);
  const roadData = road.data != null && road.data.adm_id === admId ? road.data : undefined;
  const railData = rail.data != null && rail.data.adm_id === admId ? rail.data : undefined;
  const placeName = roadData?.name ?? railData?.name;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, placeName);
  const subtitle = chartSubtitle(placeSubtitle, directDamageHazardLabel(hazard));
  const isPending =
    (roadData == null && (road.isPending || road.isFetching)) ||
    (railData == null && (rail.isPending || rail.isFetching));
  const isError = (roadData == null && road.isError) || (railData == null && rail.isError);

  if (!enabled || (roadData == null && railData == null && !isPending && !isError)) {
    return null;
  }

  const rows = buildDirectDamageInfrastructureRows(roadData?.classes, railData?.classes);

  return (
    <DirectDamageInfrastructureChart
      subtitle={subtitle}
      rows={rows}
      busy={isPending}
      error={isError}
    />
  );
}
