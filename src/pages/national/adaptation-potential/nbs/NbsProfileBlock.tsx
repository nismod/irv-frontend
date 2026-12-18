import type { NbsSeriesDims } from '@/pages/national/adaptation-potential/nbs/fetchNbs';
import type { NbsCardId } from '@/pages/national/adaptation-potential/nbs/nbsCard';
import {
  landUseLabel,
  shorelineConditionLabel,
} from '@/pages/national/adaptation-potential/nbs/nbsCopy';
import {
  buildNbsScoreboardCells,
  nbsScoreboardPendingCells,
} from '@/pages/national/adaptation-potential/nbs/nbsProfile';
import { useNbsProfile } from '@/pages/national/adaptation-potential/nbs/useNbsProfile';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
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

type NbsProfileBlockProps = {
  iso3: NationalIso3;
  card: NbsCardId;
  /** Session dims from the owning card — avoids cross-card atom subscriptions. */
  dims: NbsSeriesDims;
  /**
   * Scoreboard cell click — metric ids or planting approach ids.
   * Caller owns metric / approach session writes.
   */
  onScoreboardSelect?: (cellId: string) => void;
};

/**
 * Cell the map is showing. Cost semibolds the selected approach.
 * The other measures semibold their own quantity cell.
 */
function selectedScoreboardCellId(dims: NbsSeriesDims): string | undefined {
  if (dims.metric === 'implementation_cost') {
    return dims.approach;
  }
  return dims.metric;
}

/**
 * NBS figures for the country or the pinned admin unit.
 * All five quantities for the class in the subtitle (Area, two costs, Bio,
 * Carbon) so metrics stay comparable without flipping the map measure.
 * Class charts own the cross-class split. Catchment has no class — subtitle
 * is the place. Pending / error keep an em-dash scoreboard.
 */
export function NbsProfileBlock({ iso3, card, dims, onScoreboardSelect }: NbsProfileBlockProps) {
  const { pin, admId } = useNationalProfilePlace(iso3);
  const profile = useNbsProfile(card, iso3, admId, dims, true);
  const data = profile.data != null && profile.data.adm_id === admId ? profile.data : undefined;
  const title = profileBlockTitle(pin);
  const placeSubtitle = usePlaceProfileSubtitle(iso3, pin, data?.name);
  const classLabel =
    card === NATIONAL_LAYER_IDS.slopeVegetation && dims.landUse != null
      ? landUseLabel(dims.landUse)
      : card === NATIONAL_LAYER_IDS.mangroves && dims.shoreline != null
        ? shorelineConditionLabel(dims.shoreline)
        : null;
  const subtitle = classLabel == null ? placeSubtitle : chartSubtitle(placeSubtitle, classLabel);
  const isPending = data == null && (profile.isPending || profile.isFetching);
  const isError = data == null && profile.isError;

  if (data == null && !isPending && !isError) {
    return <ProfileStatusPanel title={title}>{NATIONAL_PROFILE_EMPTY}</ProfileStatusPanel>;
  }

  const built = data ? buildNbsScoreboardCells(data.scoreboard) : nbsScoreboardPendingCells();
  const selectedCellId = selectedScoreboardCellId(dims);

  const cells = built.map((cell) => ({
    key: cell.id,
    label: cell.label,
    valueText: cell.valueText,
    unit: cell.unit,
    pending: isPending || undefined,
    emphasized: profileCellEmphasized(cell.id, selectedCellId, built.length) || undefined,
    onLabelSelect:
      isPending || built.length <= 1 || onScoreboardSelect == null
        ? undefined
        : () => onScoreboardSelect(cell.id),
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
