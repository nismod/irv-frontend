import { useCallback, useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { populationQueryDisplayMode } from '@/pages/national/exposure/population/fetchPopulation';
import { usePopulationLayerControls } from '@/pages/national/exposure/population/populationAtoms';
import {
  POPULATION_TITLE,
  populationShowsShareOfTotal,
  populationSizeLegendLabel,
} from '@/pages/national/exposure/population/populationCopy';
import { populationSizeDualReadout } from '@/pages/national/exposure/population/populationShare';
import { usePopulationMetrics } from '@/pages/national/exposure/population/usePopulationMetrics';
import { usePopulationShareByAdmId } from '@/pages/national/exposure/population/usePopulationShareByAdmId';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import {
  compactPeopleFormatter,
  peopleCountFormatter,
  peoplePercentFormatter,
} from '@/pages/national/shared/format/peopleFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type PopulationFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /** Title Case slice name — map/chart tooltips and chart headings. */
  sliceLabel: string;
  /**
   * Map hover/callout, color-legend paren, and ranking Size tip —
   * `populationSizeLegendLabel` (`people` / `%`).
   */
  sizeLegendLabel: string;
  /** True when the metrics query is percentage (0–100), false for absolute counts. */
  isPercentage: boolean;
  /**
   * Size dual for subsets (ranking, callout, map hover). Omit for Total.
   * Mix segments use absolute people + muted `(n%)`; Total Mix has a separate
   * people summary under the place title (not this dual).
   */
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Population encoding for the shared country choropleth.
 * Reads card session (group, display mode) and the metrics query.
 * Demographic subsets own a one-line Size dual (query mode, not the raw
 * display-mode atom). Polygons stay on `useNationalGeography`.
 */
export function usePopulationFill(iso3: NationalIso3): PopulationFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.population);
  const { adminLevel } = useNationalAdminLevel();
  const { populationGroup, displayMode } = usePopulationLayerControls();
  const queryDisplayMode = populationQueryDisplayMode(populationGroup, displayMode);
  const metrics = usePopulationMetrics(
    iso3,
    adminLevel,
    populationGroup,
    queryDisplayMode,
    fillEnabled,
  );
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const isPercentage = queryDisplayMode === 'percentage';
  const showsShareOfTotal = populationShowsShareOfTotal(populationGroup);
  const shareByAdmId = usePopulationShareByAdmId(iso3, showsShareOfTotal);
  const formatValue = isPercentage ? peoplePercentFormatter : peopleCountFormatter;
  const formatBarEnd = isPercentage ? peoplePercentFormatter : compactPeopleFormatter;
  const sizeLegendLabel = populationSizeLegendLabel(isPercentage);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Observed min–max so a 10% vs 18% slice still separates.
    return buildSequentialColorScale(values);
  }, [data]);

  const readoutForAdmId = useCallback(
    (admId: string, value: number) => {
      // Size dual is subset-only; Total has no share-of-place dual.
      if (!showsShareOfTotal || populationGroup === 'total') {
        return null;
      }
      return populationSizeDualReadout({
        isPercentage,
        value,
        counterpart: shareByAdmId.counterpartByAdmId.get(admId),
      });
    },
    [isPercentage, populationGroup, shareByAdmId.counterpartByAdmId, showsShareOfTotal],
  );

  const sizeDualReadout = useMemo((): NationalFillSizeDualReadout | undefined => {
    if (!showsShareOfTotal) {
      return undefined;
    }
    return { readoutForAdmId };
  }, [readoutForAdmId, showsShareOfTotal]);

  const pending = nationalFillQueryPending(fillEnabled, metrics);

  return {
    data,
    scale,
    formatValue,
    formatBarEnd,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: POPULATION_TITLE,
    sizeLegendLabel,
    isPercentage,
    sizeDualReadout,
    ...pending,
    isFetching: pending.isFetching || shareByAdmId.isFetching,
  };
}
