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
import {
  facilityCountBarEndFormatter,
  facilityCountFormatter,
} from '@/pages/national/exposure/facility/facilityFormat';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { useSocialFacilitiesLayerControls } from '@/pages/national/risk/social-infrastructure/socialFacilitiesAtoms';
import {
  SOCIAL_FACILITIES_COUNT_UNIT,
  socialFacilitiesSliceLabel,
} from '@/pages/national/risk/social-infrastructure/socialFacilitiesCopy';
import { useSocialInfrastructureScenarioControls } from '@/pages/national/risk/social-infrastructure/socialInfrastructureScenarioAtoms';
import { useSocialFacilitiesMetrics } from '@/pages/national/risk/social-infrastructure/useSocialFacilitiesMetrics';
import {
  compactUsdFormatter,
  longUsdFormatter,
  USD_PER_YEAR_LABEL,
} from '@/pages/national/shared/format/usdFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type SocialFacilitiesFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /** Same label as the in-card legend. */
  sliceLabel: string;
  /** Ranking size legend. */
  sizeLegendLabel: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Social-facilities encoding for the shared country choropleth.
 * Facility type, metric mode, and (for counts) RP × threshold drive the map
 * and ranking. Color scale is observed min–max, zeros included.
 */
export function useSocialFacilitiesFill(iso3: NationalIso3): SocialFacilitiesFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.socialFacilities);
  const { adminLevel } = useNationalAdminLevel();
  const { facilityType, floodScenario } = useSocialInfrastructureScenarioControls();
  const { metric, damageThreshold } = useSocialFacilitiesLayerControls();
  const returnPeriodYears = metric === 'count_rp_threshold' ? floodScenario : null;
  const seriesThreshold = metric === 'count_rp_threshold' ? damageThreshold : null;
  const metrics = useSocialFacilitiesMetrics(
    iso3,
    adminLevel,
    facilityType,
    metric,
    returnPeriodYears,
    seriesThreshold,
    fillEnabled,
  );
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const sliceLabel = socialFacilitiesSliceLabel(metric);
  const isEad = metric === 'ea_damages';

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real. A positive filter would leave the map empty.
    return buildSequentialColorScale(values, {
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data]);

  // EAD → USD/year (map trails `per year` after `$`); count → facilities.
  const sizeLegendLabel = isEad ? USD_PER_YEAR_LABEL : SOCIAL_FACILITIES_COUNT_UNIT;

  return {
    data,
    scale,
    formatValue: isEad ? compactUsdFormatter : facilityCountFormatter,
    formatBarEnd: isEad ? compactUsdFormatter : facilityCountBarEndFormatter,
    formatCalloutValue: isEad ? longUsdFormatter : undefined,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel,
    sizeLegendLabel,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}
