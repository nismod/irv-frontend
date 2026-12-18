import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { capitalStockMixSegmentCaption } from '@/pages/national/exposure/capital-stock/capitalStockShare';
import { useDirectDamageLayerControls } from '@/pages/national/risk/infrastructure-network/directDamageAtoms';
import {
  DIRECT_DAMAGE_METRIC_LABEL,
  directDamageAllowsRankingMix,
  directDamageHazardLabel,
  directDamageInfrastructureLabel,
  directDamageRoadClassLabel,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageFill } from '@/pages/national/risk/infrastructure-network/useDirectDamageFill';
import { useDirectDamageMixByAdmId } from '@/pages/national/risk/infrastructure-network/useDirectDamageMixByAdmId';
import { ROADS_MIX_SEGMENTS } from '@/pages/national/shared/controls/roadClass';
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

type DirectDamageRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Direct-damage ranking for Overview and Detail.
 * Magnitude is Expected Annual Damage. Mix is a categorical road-class stack
 * at the current hazard — offered only for road + All. Individual classes,
 * rail, and power stay Magnitude-only. Mix legend is a read-only color key;
 * road class changes stay on the card. Size dual + Mix captions come from
 * the fill / shared USD Mix helper.
 */
export function DirectDamageRankingChart({ iso3 }: DirectDamageRankingChartProps) {
  const seriesEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.directDamage);
  const { hazard, infrastructureType } = useInfrastructureNetworkRiskControls();
  const { roadClass } = useDirectDamageLayerControls();
  const directDamage = useDirectDamageFill(iso3);
  const { adminLevel } = useNationalAdminLevel();
  const mixAllowed = directDamageAllowsRankingMix(infrastructureType, roadClass);
  const mixByAdmId = useDirectDamageMixByAdmId(iso3, seriesEnabled && mixAllowed);

  const MagnitudeTooltip = useMemo(() => {
    function DirectDamageRankingTooltip({ datum, rank }: PartitionRankingMagnitudeTooltipProps) {
      return rankedFillTooltip(datum, directDamage, rank);
    }

    return DirectDamageRankingTooltip;
  }, [directDamage]);

  const MixTooltip = useMemo(() => {
    function DirectDamageMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const parts = mixByAdmId.partsByAdmId.get(datum.id);

      return rankedMixTooltip(datum, {
        rank,
        formatSegmentValue: (sharePercent, _item, segmentId) => {
          const part = parts?.find((entry) => entry.id === segmentId);
          return capitalStockMixSegmentCaption({
            sharePercent,
            absoluteUsd: part?.value ?? null,
          });
        },
      });
    }

    return DirectDamageMixTooltip;
  }, [mixByAdmId.partsByAdmId]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={DIRECT_DAMAGE_METRIC_LABEL}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        directDamageHazardLabel(hazard),
        directDamageInfrastructureLabel(infrastructureType),
        ...(infrastructureType === 'road' ? [directDamageRoadClassLabel(roadClass)] : []),
      )}
      fill={{
        data: directDamage.data,
        scale: directDamage.scale,
        formatValue: directDamage.formatValue,
        formatBarEnd: directDamage.formatBarEnd,
        sizeLegendLabel: directDamage.sizeLegendLabel,
        isFetching: directDamage.isFetching || mixByAdmId.isFetching,
        isError: directDamage.isError,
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
