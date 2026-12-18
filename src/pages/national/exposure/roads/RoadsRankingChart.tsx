import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useRoadsLayerControls } from '@/pages/national/exposure/roads/roadsAtoms';
import { roadsMixSegmentCaption } from '@/pages/national/exposure/roads/roadsShare';
import { useRoadsFill } from '@/pages/national/exposure/roads/useRoadsFill';
import { useRoadsMixByAdmId } from '@/pages/national/exposure/roads/useRoadsMixByAdmId';
import {
  roadClassLabel,
  ROADS_MIX_SEGMENTS,
  roadsAllowsRankingMix,
} from '@/pages/national/shared/controls/roadClass';
import {
  chartSubtitle,
  placeScopeSubtitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import {
  PartitionRankingChart,
  type PartitionRankingMagnitudeTooltipProps,
  type PartitionRankingMixTooltipProps,
} from '@/pages/national/shared/ranking/PartitionRankingChart';
import { rankedFillTooltip } from '@/pages/national/shared/ranking/rankedFillTooltip';
import { rankedMixTooltip } from '@/pages/national/shared/ranking/rankedMixTooltip';

type RoadsRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Roads rankings for Overview and Detail.
 * Magnitude is km (the map metric). Mix is a categorical class stack of the
 * same places — offered only for All. Individual classes stay Magnitude-only.
 * Mix legend is a read-only color key; road class changes stay on the card.
 * Size dual + Mix captions come from the fill / share helpers.
 */
export function RoadsRankingChart({ iso3 }: RoadsRankingChartProps) {
  const roads = useRoadsFill(iso3);
  const { roadClass } = useRoadsLayerControls();
  const { adminLevel } = useNationalAdminLevel();
  const mixAllowed = roadsAllowsRankingMix(roadClass);
  const mixByAdmId = useRoadsMixByAdmId(iso3, mixAllowed);

  const MagnitudeTooltip = useMemo(() => {
    function RoadsRankingTooltip({ datum, rank }: PartitionRankingMagnitudeTooltipProps) {
      return rankedFillTooltip(datum, roads, rank);
    }

    return RoadsRankingTooltip;
  }, [roads]);

  const MixTooltip = useMemo(() => {
    function RoadsMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const parts = mixByAdmId.partsByAdmId.get(datum.id);

      return rankedMixTooltip(datum, {
        rank,
        formatSegmentValue: (sharePercent, _item, segmentId) => {
          const part = parts?.find((entry) => entry.id === segmentId);
          return roadsMixSegmentCaption({
            sharePercent,
            absoluteKm: part?.value ?? null,
          });
        },
      });
    }

    return RoadsMixTooltip;
  }, [mixByAdmId.partsByAdmId]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={roads.sliceLabel}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        roadClassLabel(roadClass),
      )}
      fill={{
        data: roads.data,
        scale: roads.scale,
        formatValue: roads.formatValue,
        formatBarEnd: roads.formatBarEnd,
        sizeLegendLabel: roads.sizeLegendLabel,
        isFetching: roads.isFetching || mixByAdmId.isFetching,
        isError: roads.isError,
      }}
      mix={
        mixAllowed
          ? {
              segments: ROADS_MIX_SEGMENTS,
              ...mixByAdmId,
            }
          : undefined
      }
      MagnitudeTooltip={MagnitudeTooltip}
      MixTooltip={mixAllowed ? MixTooltip : undefined}
    />
  );
}
