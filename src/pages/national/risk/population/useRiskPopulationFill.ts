import { useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { useRiskPopulationLayerControls } from '@/pages/national/risk/population/riskPopulationAtoms';
import {
  riskPopulationActiveGroup,
  riskPopulationSizeLegendLabel,
  riskPopulationSliceLabel,
} from '@/pages/national/risk/population/riskPopulationCopy';
import { useRiskPopulationMetrics } from '@/pages/national/risk/population/useRiskPopulationMetrics';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type RiskPopulationFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /**
   * Map color-legend / hover / ranking measure — metric noun only
   * (`People Exposed` / `People Exposed per Year`). Group on subtitle / card.
   */
  sliceLabel: string;
  /** Same measure noun as `sliceLabel` (hover / callout). */
  mapMeasureTitle: string;
  /** Bare legend — no unit paren on the color title. */
  mapLegendUnit: '';
  /**
   * Map hover/callout and ranking Size tip — always `people`.
   * Mix shows segment swatches only; Mix tooltip still labels
   * `Total people exposed` when summarizing age Mix.
   */
  sizeLegendLabel: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Population-risk encoding for the shared country choropleth.
 * Layer, group, and metric drive the map and ranking. Color scale is
 * observed min–max, zeros included. There is no percentage series.
 */
export function useRiskPopulationFill(iso3: NationalIso3): RiskPopulationFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.riskPopulation);
  const { adminLevel } = useNationalAdminLevel();
  const { populationLayer, wealthGroup, populationGroup, riskMetric } =
    useRiskPopulationLayerControls();
  const group = riskPopulationActiveGroup(populationLayer, wealthGroup, populationGroup);
  const metrics = useRiskPopulationMetrics(
    iso3,
    adminLevel,
    populationLayer,
    group,
    riskMetric,
    fillEnabled,
  );
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    return buildSequentialColorScale(values);
  }, [data]);

  return {
    data,
    scale,
    formatValue: peopleCountFormatter,
    formatBarEnd: compactPeopleFormatter,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: riskPopulationSliceLabel(riskMetric),
    mapMeasureTitle: riskPopulationSliceLabel(riskMetric),
    mapLegendUnit: '',
    sizeLegendLabel: riskPopulationSizeLegendLabel(),
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}
