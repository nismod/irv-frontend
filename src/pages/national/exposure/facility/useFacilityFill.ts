import { useMemo } from 'react';

import { buildSequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScale';
import type { SequentialColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';

import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import { useNationalLayerSeriesEnabled } from '@/pages/national/catalogue/nationalLayers';
import { useEducationalFacilitiesLayerControls } from '@/pages/national/exposure/educational-facilities/educationalFacilitiesAtoms';
import {
  FACILITY_LAYER_ID,
  type FacilityCard,
} from '@/pages/national/exposure/facility/facilityCard';
import {
  facilityMapMeasureTitle,
  facilitySeriesDemographicGroup,
  facilitySliceLabel,
  facilitySliceUnit,
} from '@/pages/national/exposure/facility/facilityCopy';
import { facilityFormatters } from '@/pages/national/exposure/facility/facilityFormat';
import type { FacilityMetric } from '@/pages/national/exposure/facility/facilityMetric';
import { useFacilityMetrics } from '@/pages/national/exposure/facility/useFacilityMetrics';
import { useHealthcareFacilitiesLayerControls } from '@/pages/national/exposure/healthcare-facilities/healthcareFacilitiesAtoms';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import type { DemographicGroup } from '@/pages/national/shared/controls/demographicGroups';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type FacilityFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /** Map legend + ranking title (`Facilities` / `Facilities per 100K`). */
  sliceLabel: string;
  /** Map hover/callout measure (`Healthcare` / `Education`). */
  mapMeasureTitle: string;
  /**
   * Map hover/callout, ranking Size tip, and profile Top Region unit —
   * `facilitySliceUnit` (`facilities` / `facilities per 100K`). Population
   * group on card / rate subtitle.
   */
  sizeLegendLabel: string;
  /**
   * Bare color-legend title — slice label already names count vs rate.
   * Hover trails `sizeLegendLabel` under `mapMeasureTitle`.
   */
  mapLegendUnit: '';
  metric: FacilityMetric;
  /** Group used on the series query (total when metric is count). */
  seriesGroup: DemographicGroup;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Facility encoding for the shared country choropleth.
 * Reads fill-query enablement, card metric/group session, and the metrics query.
 * Polygons stay on `useNationalGeography`.
 * Non-negative scale keeps published zeros on the map; nulls stay unpainted.
 */
export function useFacilityFill(
  card: FacilityCard,
  iso3: NationalIso3,
  metric: FacilityMetric,
  populationGroup: DemographicGroup,
): FacilityFill {
  const fillEnabled = useNationalLayerSeriesEnabled(FACILITY_LAYER_ID[card]);
  const { adminLevel } = useNationalAdminLevel();
  const seriesGroup = facilitySeriesDemographicGroup(metric, populationGroup);
  const metrics = useFacilityMetrics(card, iso3, adminLevel, metric, seriesGroup, fillEnabled);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const { formatValue, formatBarEnd } = facilityFormatters(metric);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real; null (e.g. MOZ blanks) stays out of the domain.
    return buildSequentialColorScale(values, {
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data]);

  return {
    data,
    scale,
    formatValue,
    formatBarEnd,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: facilitySliceLabel(metric),
    mapMeasureTitle: facilityMapMeasureTitle(card),
    sizeLegendLabel: facilitySliceUnit(metric),
    mapLegendUnit: '',
    metric,
    seriesGroup,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}

/** Healthcare Facilities choropleth — closes over that card's session. */
export function useHealthcareFacilitiesFill(iso3: NationalIso3): FacilityFill {
  const { metric, populationGroup } = useHealthcareFacilitiesLayerControls();
  return useFacilityFill('healthcare-facilities', iso3, metric, populationGroup);
}

/** Educational Facilities choropleth — closes over that card's session. */
export function useEducationalFacilitiesFill(iso3: NationalIso3): FacilityFill {
  const { metric, populationGroup } = useEducationalFacilitiesLayerControls();
  return useFacilityFill('educational-facilities', iso3, metric, populationGroup);
}
