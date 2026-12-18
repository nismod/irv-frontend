import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import {
  populationMixSegmentCaption,
  populationMixTotalSummary,
} from '@/pages/national/exposure/population/populationShare';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  RISK_POPULATION_MIX_TOTAL_LABEL,
  riskPopulationActiveGroup,
  riskPopulationGroupLabel,
  riskPopulationMetricLabel,
  riskPopulationMixPartition,
  riskPopulationMixSegments,
  riskPopulationSliceLabel,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { useRiskPopulationFill } from '@/pages/national/risk/population/useRiskPopulationFill';
import { useRiskPopulationMixByAdmId } from '@/pages/national/risk/population/useRiskPopulationMixByAdmId';
import { mixPartsAbsoluteSum } from '@/pages/national/shared/composition/mixPartsByAdmId';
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
import { rankedBarTooltip } from '@/pages/national/shared/ranking/rankedBarTooltip';
import { rankedMixTooltip } from '@/pages/national/shared/ranking/rankedMixTooltip';

type RiskPopulationRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Rankings for the active population-risk series.
 * Magnitude is the map measure (`People Exposed` / `People Exposed per Year`).
 * Return period sits on the subtitle when the title is the event exposure
 * noun (AAE title already says per year). Mix is a categorical
 * 100% stack — Total demographics (age) or wealth q1–q5. Size legend stays
 * on the short unit (`people`); Mix shows segment swatches only. Mix
 * tooltip labels the region exposure headcount (`Total people exposed`),
 * then segment rows. (Wealth Distribution’s selection-aware Size tip is
 * the Mix End exception — not used here.)
 */
export function RiskPopulationRankingChart({ iso3 }: RiskPopulationRankingChartProps) {
  const seriesEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riskPopulation);
  const population = useRiskPopulationFill(iso3);
  const { populationLayer, wealthGroup, populationGroup, riskMetric } =
    useRiskPopulationLayerControls();
  const group = riskPopulationActiveGroup(populationLayer, wealthGroup, populationGroup);
  const { adminLevel } = useNationalAdminLevel();
  const mixPartition = riskPopulationMixPartition(populationLayer, wealthGroup, populationGroup);
  const mixAllowed = mixPartition != null;
  const mixByAdmId = useRiskPopulationMixByAdmId(
    iso3,
    seriesEnabled && mixAllowed,
    riskMetric,
    mixPartition,
  );

  /** Published Total by place — age Mix region summary (Total-only Mix). */
  const totalPeopleByAdmId = useMemo(() => absoluteByAdmId(population.data), [population.data]);

  const MagnitudeTooltip = useMemo(() => {
    function RiskPopulationRankingTooltip({ datum, rank }: PartitionRankingMagnitudeTooltipProps) {
      return rankedBarTooltip(datum, {
        formatValue: population.formatValue,
        sizeLegendLabel: population.sizeLegendLabel,
        rank,
      });
    }

    return RiskPopulationRankingTooltip;
  }, [population.formatValue, population.sizeLegendLabel]);

  const MixTooltip = useMemo(() => {
    function RiskPopulationMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const parts = mixByAdmId.partsByAdmId.get(datum.id);
      const absoluteCount =
        mixPartition === 'age'
          ? (totalPeopleByAdmId.get(datum.id) ?? null)
          : mixPartsAbsoluteSum(parts);
      const summary = populationMixTotalSummary({ absoluteCount });

      return rankedMixTooltip(datum, {
        rank,
        summaryLabel: summary ? RISK_POPULATION_MIX_TOTAL_LABEL : undefined,
        summaryValue: summary?.value,
        formatSegmentValue: (sharePercent, _item, segmentId) => {
          const part = parts?.find((entry) => entry.id === segmentId);
          return populationMixSegmentCaption({
            sharePercent,
            absoluteCount: part?.value ?? null,
          });
        },
      });
    }

    return RiskPopulationMixTooltip;
  }, [mixByAdmId.partsByAdmId, mixPartition, totalPeopleByAdmId]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      // Metric noun — same as map legend / hover (group on subtitle).
      title={riskPopulationSliceLabel(riskMetric)}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        ...(riskMetric !== 'average_annual_exposure_protected'
          ? [riskPopulationMetricLabel(riskMetric)]
          : []),
        riskPopulationGroupLabel(populationLayer, group),
      )}
      fill={{
        data: population.data,
        scale: population.scale,
        formatValue: population.formatValue,
        formatBarEnd: population.formatBarEnd,
        sizeLegendLabel: population.sizeLegendLabel,
        isFetching: population.isFetching || mixByAdmId.isFetching,
        isError: population.isError,
      }}
      mix={
        mixAllowed
          ? {
              segments: riskPopulationMixSegments(mixPartition),
              ...mixByAdmId,
            }
          : undefined
      }
      MagnitudeTooltip={MagnitudeTooltip}
      MixTooltip={mixAllowed ? MixTooltip : undefined}
    />
  );
}
