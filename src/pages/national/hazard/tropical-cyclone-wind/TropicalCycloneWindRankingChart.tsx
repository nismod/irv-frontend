import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useTropicalCycloneWindLayerControls } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindAtoms';
import {
  windMixSegmentsForThreshold,
  windThresholdLabel,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { windBandsForThreshold } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindExclusiveBands';
import {
  windMixRegionSummary,
  windMixSegmentCaption,
} from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindTooltipCopy';
import { useTropicalCycloneWindFill } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindFill';
import { useTropicalCycloneWindMixByAdmId } from '@/pages/national/hazard/tropical-cyclone-wind/useTropicalCycloneWindMixByAdmId';
import { returnPeriodLabel } from '@/pages/national/shared/controls/returnPeriod';
import {
  chartSubtitle,
  placeScopeSubtitle,
} from '@/pages/national/shared/profile/profileBlockTitle';
import { absoluteByAdmId } from '@/pages/national/shared/ranking/absoluteByAdmId';
import {
  PartitionRankingChart,
  type PartitionRankingMagnitudeTooltipProps,
  type PartitionRankingMixTooltipProps,
} from '@/pages/national/shared/ranking/PartitionRankingChart';
import { rankedFillTooltip } from '@/pages/national/shared/ranking/rankedFillTooltip';
import { rankedMixTooltip } from '@/pages/national/shared/ranking/rankedMixTooltip';

type TropicalCycloneWindRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Tropical cyclone wind rankings for Overview and Detail.
 * Magnitude is the map metric (selected RP × threshold × mode). Mix is the
 * exclusive category breakdown **of that same threshold** (e.g. Cat 3+ →
 * Cat3/4/5). Cat 5+ is Magnitude-only — one band is not a mix. Mix legend is
 * read-only: `WindBand` ids must not call `setThreshold`. Mix / sort / Show
 * all are local.
 *
 * Tooltips: Size is viz + rank (callout/map keep muted counterpart; Absolute
 * `km²` trails via `mapInlineUnit`). Mix region summary follows display mode
 * (`{%} exposed` ↔ `{compact} km²`). Mix segment rows stay absolute area +
 * muted composition share (band share ≠ region %).
 */
export function TropicalCycloneWindRankingChart({ iso3 }: TropicalCycloneWindRankingChartProps) {
  const wind = useTropicalCycloneWindFill(iso3);
  const { returnPeriod, threshold } = useTropicalCycloneWindLayerControls();
  const { adminLevel } = useNationalAdminLevel();
  const mixBands = windBandsForThreshold(threshold);
  // Prefetch all six threshold series while ranking mounts (shared with Magnitude).
  const mixByAdmId = useTropicalCycloneWindMixByAdmId(iso3, true);
  const areaMagnitudeByAdmId = useMemo(() => {
    if (!wind.isPercentage) {
      return absoluteByAdmId(wind.data);
    }
    return wind.counterpartByAdmId;
  }, [wind.counterpartByAdmId, wind.data, wind.isPercentage]);
  const percentMagnitudeByAdmId = useMemo(() => {
    if (wind.isPercentage) {
      return absoluteByAdmId(wind.data);
    }
    return wind.counterpartByAdmId;
  }, [wind.counterpartByAdmId, wind.data, wind.isPercentage]);

  const MagnitudeTooltip = useMemo(() => {
    function TropicalCycloneWindRankingTooltip({
      datum,
      rank,
    }: PartitionRankingMagnitudeTooltipProps) {
      return rankedFillTooltip(datum, wind, rank);
    }

    return TropicalCycloneWindRankingTooltip;
  }, [wind]);

  const MixTooltip = useMemo(() => {
    function TropicalCycloneWindMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const summary = windMixRegionSummary({
        isPercentage: wind.isPercentage,
        percent: percentMagnitudeByAdmId.get(datum.id),
        areaKm2: areaMagnitudeByAdmId.get(datum.id),
      });
      const areaParts = mixByAdmId.areaPartsByAdmId.get(datum.id);

      return rankedMixTooltip(datum, {
        rank,
        summaryValue: summary?.value,
        summarySuffix: summary?.suffix,
        formatSegmentValue: (sharePercent, _item, segmentId) => {
          const areaPart = areaParts?.find((part) => part.id === segmentId);
          return windMixSegmentCaption({
            sharePercent,
            areaKm2: areaPart?.value ?? null,
          });
        },
      });
    }

    return TropicalCycloneWindMixTooltip;
  }, [
    areaMagnitudeByAdmId,
    mixByAdmId.areaPartsByAdmId,
    percentMagnitudeByAdmId,
    wind.isPercentage,
  ]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={wind.sliceLabel}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        returnPeriodLabel(returnPeriod),
        windThresholdLabel(threshold),
      )}
      fill={{
        data: wind.data,
        scale: wind.scale,
        formatValue: wind.formatValue,
        formatBarEnd: wind.formatBarEnd,
        sizeLegendLabel: wind.sizeLegendLabel,
        isFetching: wind.isFetching || mixByAdmId.isFetching,
        isError: wind.isError,
        isPercentage: wind.isPercentage,
      }}
      mix={
        mixBands.length >= 2
          ? {
              segments: windMixSegmentsForThreshold(threshold),
              partsByAdmId: mixByAdmId.partsByAdmId,
              isFetching: mixByAdmId.isFetching,
              isError: mixByAdmId.isError,
            }
          : undefined
      }
      MagnitudeTooltip={MagnitudeTooltip}
      MixTooltip={MixTooltip}
    />
  );
}
