import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRiverFloodingLayerControls } from '@/pages/national/hazard/river-flooding/riverFloodingAtoms';
import {
  buildRiverFloodingProfileCells,
  riverFloodingProfilePendingCells,
} from '@/pages/national/hazard/river-flooding/riverFloodingProfile';
import { useRiverFloodingProfile } from '@/pages/national/hazard/river-flooding/useRiverFloodingProfile';
import { returnPeriodLabel } from '@/pages/national/shared/controls/returnPeriod';
import { useNationalProfilePlace } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  chartSubtitle,
  NATIONAL_PROFILE_EMPTY,
  profileBlockTitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { profileCellEmphasized } from '@/pages/national/shared/profile/profileCellLabels';
import { ProfileScoreboard } from '@/pages/national/shared/profile/ProfileScoreboard';
import { ProfileStatusPanel } from '@/pages/national/shared/profile/ProfileStatusPanel';
import { usePlaceProfileSubtitle } from '@/pages/national/shared/profile/usePlaceProfileSubtitle';

type RiverFloodingProfileBlockProps = {
  iso3: NationalIso3;
};

/**
 * All four hazard metrics at the selected return period for the country or
 * pinned unit. Fed only by the profile endpoint — not the choropleth series.
 * Pending / error keep the scoreboard with em-dash placeholders;
 * published-null facts show ``No data`` (e.g. national p90).
 */
export function RiverFloodingProfileBlock({ iso3 }: RiverFloodingProfileBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const { metric, setMetric, returnPeriod } = useRiverFloodingLayerControls();
  const profile = useRiverFloodingProfile(iso3, admId, returnPeriod, true);
  const data =
    profile.data != null &&
    profile.data.adm_id === admId &&
    profile.data.return_period_years === returnPeriod
      ? profile.data
      : undefined;
  const title = profileBlockTitle(pin);
  const subtitle = chartSubtitle(
    usePlaceProfileSubtitle(iso3, pin, data?.name),
    returnPeriodLabel(returnPeriod),
  );
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return <ProfileStatusPanel title={title}>{NATIONAL_PROFILE_EMPTY}</ProfileStatusPanel>;
  }

  const built = data
    ? buildRiverFloodingProfileCells(data.metrics)
    : riverFloodingProfilePendingCells();

  const cells = built.map((cell) => ({
    key: cell.metric,
    label: cell.label,
    valueText: cell.valueText,
    unit: cell.unit,
    pending: isPending || undefined,
    emphasized: profileCellEmphasized(cell.metric, metric, built.length) || undefined,
    onLabelSelect: isPending || built.length <= 1 ? undefined : () => setMetric(cell.metric),
  }));

  return (
    <ProfileScoreboard
      title={title}
      subtitle={subtitle}
      busy={isPending}
      error={isError}
      cells={cells}
    />
  );
}
