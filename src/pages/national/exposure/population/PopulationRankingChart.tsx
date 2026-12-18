import { useMemo } from 'react';

import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import { nationalAdminLevelReadout } from '@/pages/national/catalogue/nationalGeographyCopy';
import { NATIONAL_ISO3_LABELS, type NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import {
  POPULATION_MIX_SEGMENTS,
  populationAllowsRankingMix,
} from '@/pages/national/exposure/population/populationCopy';
import {
  populationMixSegmentCaption,
  populationMixTotalSummary,
} from '@/pages/national/exposure/population/populationShare';
import { usePopulationFill } from '@/pages/national/exposure/population/usePopulationFill';
import { usePopulationMixByAdmId } from '@/pages/national/exposure/population/usePopulationMixByAdmId';
import { demographicGroupLabel } from '@/pages/national/shared/controls/demographicGroups';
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

type PopulationRankingChartProps = {
  iso3: NationalIso3;
};

/**
 * Population rankings for Overview and Detail.
 * Magnitude is the map metric. Mix is a categorical age stack of the same
 * places — offered only for Total. Age-band, sex, and childbearing stay
 * Magnitude-only. Mix legend is a read-only color key (group changes stay
 * on card / detail / doughnut). Sort, pin, and map click follow the map
 * series. Mix / sort / Show all are local.
 *
 * Tooltips: Size is the viz number only (rank stays; category on the size
 * legend; no counterpart paren). Total Mix shows an absolute people summary
 * under the title. Mix segments are absolute headcount + muted composition
 * share (not display-mode flip).
 */
export function PopulationRankingChart({ iso3 }: PopulationRankingChartProps) {
  const population = usePopulationFill(iso3);
  const { populationGroup } = usePopulationLayerControls();
  const { adminLevel } = useNationalAdminLevel();
  const mixAllowed = populationAllowsRankingMix(populationGroup);
  const mixByAdmId = usePopulationMixByAdmId(iso3, mixAllowed);

  /** Total people by place — Mix Total summary (Total is absolute-only). */
  const totalPeopleByAdmId = useMemo(() => absoluteByAdmId(population.data), [population.data]);

  const MagnitudeTooltip = useMemo(() => {
    function PopulationRankingTooltip({ datum, rank }: PartitionRankingMagnitudeTooltipProps) {
      return rankedFillTooltip(datum, population, rank);
    }

    return PopulationRankingTooltip;
  }, [population]);

  const MixTooltip = useMemo(() => {
    function PopulationMixTooltip({ datum, rank }: PartitionRankingMixTooltipProps) {
      const summary = populationMixTotalSummary({
        absoluteCount: totalPeopleByAdmId.get(datum.id),
      });
      const parts = mixByAdmId.partsByAdmId.get(datum.id);

      return rankedMixTooltip(datum, {
        rank,
        summaryLabel: summary?.label,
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

    return PopulationMixTooltip;
  }, [mixByAdmId.partsByAdmId, totalPeopleByAdmId]);

  return (
    <PartitionRankingChart
      iso3={iso3}
      title={population.sliceLabel}
      subtitlePrefix={chartSubtitle(
        placeScopeSubtitle(NATIONAL_ISO3_LABELS[iso3], nationalAdminLevelReadout(adminLevel)),
        demographicGroupLabel(populationGroup),
      )}
      fill={{
        data: population.data,
        scale: population.scale,
        formatValue: population.formatValue,
        formatBarEnd: population.formatBarEnd,
        sizeLegendLabel: population.sizeLegendLabel,
        isFetching: population.isFetching || mixByAdmId.isFetching,
        isError: population.isError,
        isPercentage: population.isPercentage,
      }}
      mix={
        mixAllowed
          ? {
              segments: POPULATION_MIX_SEGMENTS,
              ...mixByAdmId,
            }
          : undefined
      }
      MagnitudeTooltip={MagnitudeTooltip}
      MixTooltip={mixAllowed ? MixTooltip : undefined}
    />
  );
}
