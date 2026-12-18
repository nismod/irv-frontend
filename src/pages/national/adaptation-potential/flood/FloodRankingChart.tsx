import { useMemo } from 'react';

import { StatCell } from '@/lib/playfair/figure/StatCell';

import {
  isFloodProtectionProfile,
  type FloodSeriesDims,
} from '@/pages/national/adaptation-potential/flood/fetchFlood';
import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import {
  FLOOD_MIX_SEGMENTS,
  FLOOD_PROTECTION_NATIONAL_CELL_INFO,
  FLOOD_PROTECTION_NATIONAL_CELL_LABEL,
  floodAllowsRankingMix,
  urbanisationClassLabel,
} from '@/pages/national/adaptation-potential/flood/floodCopy';
import {
  buildFloodProtectionMetric,
  floodProtectionPendingMetric,
} from '@/pages/national/adaptation-potential/flood/floodProfile';
import type { FloodFill } from '@/pages/national/adaptation-potential/flood/useFloodFill';
import { useFloodProfile } from '@/pages/national/adaptation-potential/flood/useFloodProfile';
import { useRiverNetworkMixByAdmId } from '@/pages/national/adaptation-potential/flood/useRiverNetworkMixByAdmId';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { roadsMixSegmentCaption } from '@/pages/national/exposure/roads/roadsShare';
import { profileAdmId } from '@/pages/national/shared/profile/profileAdmId';
import {
  chartSubtitle,
  placeScopeSubtitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import {
  NO_DATA_LABEL,
  PROFILE_PENDING_VALUE,
  profileFigureUnit,
} from '@/pages/national/shared/profile/profileCellLabels';
import {
  PartitionRankingChart,
  type PartitionRankingMagnitudeTooltipProps,
  type PartitionRankingMixTooltipProps,
} from '@/pages/national/shared/ranking/PartitionRankingChart';
import { rankedBarTooltip } from '@/pages/national/shared/ranking/rankedBarTooltip';
import { rankedMixTooltip } from '@/pages/national/shared/ranking/rankedMixTooltip';

type FloodRankingChartProps = {
  iso3: NationalIso3;
  card: FloodCardId;
  dims: FloodSeriesDims;
  /** Map fill from the owning card hook — shared with the choropleth. */
  fill: FloodFill;
};

/**
 * Flood ranking for Overview and Detail.
 * Magnitude is the map metric. Mix is a categorical urbanisation stack of
 * river length on River Network Context when All/total is selected; rural /
 * town / city and Existing Flood Protection stay Magnitude-only. Mix legend
 * is a read-only color key; urbanisation changes stay on the card. Mix
 * segments are absolute km + muted stack share. Mix is 100% of rural + town
 * + city; published total may be larger.
 *
 * Existing Flood Protection mounts **National** Protection Standard (Admin 0
 * only) as ranking figures — pins stay on the highlighted bar. River Network
 * Context and NBS keep their own figure boards.
 */
export function FloodRankingChart({ iso3, card, dims, fill: flood }: FloodRankingChartProps) {
  const { adminLevel } = useNationalAdminLevel();
  const seriesEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riverNetworkContext);
  const mixAllowed = floodAllowsRankingMix(card, dims.urbanisation);
  const mixByAdmId = useRiverNetworkMixByAdmId(iso3, mixAllowed && seriesEnabled);
  const isProtection = card === NATIONAL_LAYER_IDS.existingFloodProtection;
  // Country figure only — never the pinned admin unit.
  const countryAdmId = profileAdmId(iso3, null);
  const protectionProfile = useFloodProfile(
    NATIONAL_LAYER_IDS.existingFloodProtection,
    iso3,
    countryAdmId,
    isProtection,
  );
  const protectionData =
    isProtection &&
    protectionProfile.data != null &&
    protectionProfile.data.adm_id === countryAdmId &&
    isFloodProtectionProfile(protectionProfile.data)
      ? protectionProfile.data
      : undefined;
  const protectionPending =
    isProtection &&
    protectionData == null &&
    (protectionProfile.isPending || protectionProfile.isFetching);
  const protectionMetric =
    protectionData != null
      ? buildFloodProtectionMetric(protectionData.protection_standard_mode)
      : floodProtectionPendingMetric();

  const MagnitudeTooltip = useMemo(() => {
    function FloodRankingTooltip({ datum, rank }: PartitionRankingMagnitudeTooltipProps) {
      return rankedBarTooltip(datum, {
        formatValue: flood.formatValue,
        sizeLegendLabel: flood.sizeLegendLabel,
        rank,
      });
    }

    return FloodRankingTooltip;
  }, [flood.formatValue, flood.sizeLegendLabel]);

  const MixTooltip = useMemo(() => {
    function FloodMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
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

    return FloodMixTooltip;
  }, [mixByAdmId.partsByAdmId]);

  const protectionValue = protectionPending
    ? PROFILE_PENDING_VALUE
    : (protectionMetric.valueText ?? NO_DATA_LABEL);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={flood.sliceLabel}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        ...(card === NATIONAL_LAYER_IDS.riverNetworkContext && dims.urbanisation != null
          ? [urbanisationClassLabel(dims.urbanisation)]
          : []),
      )}
      fill={{
        data: flood.data,
        scale: flood.scale,
        formatValue: flood.formatValue,
        formatBarEnd: flood.formatBarEnd,
        sizeLegendLabel: flood.sizeLegendLabel,
        isFetching: flood.isFetching || mixByAdmId.isFetching,
        isError: flood.isError,
      }}
      figures={
        isProtection ? (
          <dl className="m-0 w-fit">
            <StatCell
              layout="inline"
              label={FLOOD_PROTECTION_NATIONAL_CELL_LABEL}
              info={FLOOD_PROTECTION_NATIONAL_CELL_INFO}
              value={protectionValue}
              unit={profileFigureUnit(
                protectionMetric.unit,
                protectionPending ? null : protectionMetric.valueText,
              )}
            />
          </dl>
        ) : undefined
      }
      mix={
        mixAllowed
          ? {
              segments: FLOOD_MIX_SEGMENTS,
              ...mixByAdmId,
            }
          : undefined
      }
      MagnitudeTooltip={MagnitudeTooltip}
      MixTooltip={mixAllowed ? MixTooltip : undefined}
    />
  );
}
