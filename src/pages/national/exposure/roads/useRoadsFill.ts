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
import { useRoadsLayerControls } from '@/pages/national/exposure/roads/roadsAtoms';
import {
  ROADS_MEASURE_TITLE,
  ROADS_UNIT_LABEL,
  roadsShowsShareOfTotal,
} from '@/pages/national/exposure/roads/roadsCopy';
import { roadsSizeDualReadout } from '@/pages/national/exposure/roads/roadsShare';
import { useRoadsMetrics } from '@/pages/national/exposure/roads/useRoadsMetrics';
import { useRoadsShareByAdmId } from '@/pages/national/exposure/roads/useRoadsShareByAdmId';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { compactKmFormatter, kmFormatter } from '@/pages/national/shared/format/kmFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type RoadsFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /**
   * Measure-only title — always `ROADS_MEASURE_TITLE` (`Road Length`).
   * Road class stays on the ranking subtitle and card control.
   */
  sliceLabel: string;
  /** Map hover/callout, color-legend paren, and ranking Size tip — `km`. */
  sizeLegendLabel: string;
  /** Size dual for subset classes; omit for All. */
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Roads encoding for the shared country choropleth.
 * Reads card session (road class) and the metrics query.
 * Owns Size dual readouts for subset road classes (share of All).
 * Polygons stay on `useNationalGeography`.
 */
export function useRoadsFill(iso3: NationalIso3): RoadsFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.roads);
  const { adminLevel } = useNationalAdminLevel();
  const { roadClass } = useRoadsLayerControls();
  const metrics = useRoadsMetrics(iso3, adminLevel, roadClass, fillEnabled);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const showsShareOfTotal = roadsShowsShareOfTotal(roadClass);
  const shareByAdmId = useRoadsShareByAdmId(iso3, showsShareOfTotal);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    // Published zeros are real (e.g. no motorway). Positive filter would drop them.
    return buildSequentialColorScale(values, {
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data]);

  const readoutForAdmId = useCallback(
    (admId: string, value: number) => {
      if (!showsShareOfTotal) {
        return null;
      }
      return roadsSizeDualReadout({
        value,
        total: shareByAdmId.totalByAdmId.get(admId),
        formatValue: compactKmFormatter,
      });
    },
    [shareByAdmId.totalByAdmId, showsShareOfTotal],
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
    formatValue: kmFormatter,
    formatBarEnd: compactKmFormatter,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel: ROADS_MEASURE_TITLE,
    sizeLegendLabel: ROADS_UNIT_LABEL,
    sizeDualReadout,
    ...pending,
    isFetching: pending.isFetching || shareByAdmId.isFetching,
  };
}
