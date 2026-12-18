import {
  finiteRowsByDescendingValue,
  rankByDescendingValue,
} from '@/lib/playfair/charts/band/bar/rankByDescendingValue';

import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  directDamageHazardLabel,
  directDamageInfrastructureLabel,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import {
  buildDirectDamageProfileCells,
  directDamageProfilePendingCells,
} from '@/pages/national/risk/infrastructure-network/directDamageProfile';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageFill } from '@/pages/national/risk/infrastructure-network/useDirectDamageFill';
import { useDirectDamageProfile } from '@/pages/national/risk/infrastructure-network/useDirectDamageProfile';
import { longUsdFormatter } from '@/pages/national/shared/format/usdFormat';
import {
  buildRegionRankProfileCell,
  withRegionRankProfileCell,
} from '@/pages/national/shared/profile/buildRegionRankProfileCell';
import {
  buildTopRegionProfileCell,
  withTopRegionProfileCell,
} from '@/pages/national/shared/profile/buildTopRegionProfileCell';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_PROFILE_EMPTY,
  profileBlockTitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { ProfileScoreboard } from '@/pages/national/shared/profile/ProfileScoreboard';
import { ProfileStatusPanel } from '@/pages/national/shared/profile/ProfileStatusPanel';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';
import { placeRankRows, uniqueTopRegion } from '@/pages/national/shared/ranking/placeRankRows';
import { rankingPaintPending } from '@/pages/national/shared/ranking/rankingChartItems';

type DirectDamageProfileBlockProps = {
  iso3: NationalIso3;
};

/**
 * Thin EAD profile for cyclone / power (All cell + Top Region / Region Rank).
 * Admin 0: EAD + Top Region peer when `uniqueTopRegion` finds a unique max.
 * Pinned: EAD + Region Rank (`of N` as shareText) from the choropleth series.
 * Flooding uses Damage by Infrastructure Type instead — no Regional Profile tile.
 */
export function DirectDamageProfileBlock({ iso3 }: DirectDamageProfileBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const unpinned = pin == null;
  const { hazard, infrastructureType } = useInfrastructureNetworkRiskControls();
  const profile = useDirectDamageProfile(iso3, admId, hazard, infrastructureType, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const title = profileBlockTitle(pin);
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const subtitle = chartSubtitle(
    placeSubtitle,
    directDamageHazardLabel(hazard),
    directDamageInfrastructureLabel(infrastructureType),
  );
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  const fill = useDirectDamageFill(iso3);
  const placeRows = placeRankRows(fill.data);
  const placesBusy = rankingPaintPending({
    isFetching: fill.isPending || fill.isFetching,
    itemCount: placeRows.length,
    isError: fill.isError,
  });
  const placesError = fill.isError;
  const top = unpinned ? uniqueTopRegion(placeRows) : null;
  const finitePeers = finiteRowsByDescendingValue(placeRows);
  const peerCount = finitePeers.length;
  const rank = unpinned ? null : (rankByDescendingValue(placeRows).get(admId) ?? null);

  if (data == null && !isPending && !isError) {
    return <ProfileStatusPanel title={title}>{NATIONAL_PROFILE_EMPTY}</ProfileStatusPanel>;
  }

  const built = data
    ? buildDirectDamageProfileCells(data.classes)
    : directDamageProfilePendingCells();

  const eadCells = built.map((cell) => ({
    key: cell.key,
    label: cell.label,
    valueText: cell.valueText,
    pending: isPending || undefined,
  }));

  const cells = unpinned
    ? withTopRegionProfileCell(
        eadCells,
        buildTopRegionProfileCell({
          top,
          formatValue: longUsdFormatter,
          pending: placesBusy,
        }),
      )
    : withRegionRankProfileCell(
        eadCells,
        buildRegionRankProfileCell({
          rank,
          peerCount,
          pending: placesBusy,
        }),
      );

  return (
    <ProfileScoreboard
      title={title}
      subtitle={subtitle}
      busy={isPending}
      error={isError || placesError}
      cells={cells}
    />
  );
}
