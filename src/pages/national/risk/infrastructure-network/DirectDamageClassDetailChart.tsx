import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { DirectDamageClassChart } from '@/pages/national/risk/infrastructure-network/DirectDamageClassChart';
import {
  directDamageHazardLabel,
  directDamageInfrastructureLabel,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { buildDirectDamageClassRows } from '@/pages/national/risk/infrastructure-network/directDamageProfile';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageProfile } from '@/pages/national/risk/infrastructure-network/useDirectDamageProfile';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import { chartSubtitle } from '@/pages/national/shared/profile/profileBlockTitle';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type DirectDamageClassDetailChartProps = {
  iso3: NationalIso3;
};

/**
 * Road-class damage composition for Overview and Detail.
 * Flooding + roads only — pairs with Damage by Infrastructure Type.
 */
export function DirectDamageClassDetailChart({ iso3 }: DirectDamageClassDetailChartProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { hazard, infrastructureType } = useInfrastructureNetworkRiskControls();
  const enabled = hazard === 'river_flood' && infrastructureType === 'road';
  const profile = useDirectDamageProfile(iso3, admId, hazard, infrastructureType, enabled);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const subtitle = chartSubtitle(
    placeSubtitle,
    directDamageHazardLabel(hazard),
    directDamageInfrastructureLabel(infrastructureType),
  );
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (!enabled || (data == null && !isPending && !isError)) {
    return null;
  }

  const classRows = data ? buildDirectDamageClassRows(data.classes) : [];

  return (
    <DirectDamageClassChart subtitle={subtitle} rows={classRows} busy={isPending} error={isError} />
  );
}
