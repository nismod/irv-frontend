import { useCallback, useMemo } from 'react';

import { absoluteShareSizeDualReadout } from '@/lib/playfair/legend/panel/sizeDualCaptions';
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
import { useDirectDamageLayerControls } from '@/pages/national/risk/infrastructure-network/directDamageAtoms';
import {
  DIRECT_DAMAGE_METRIC_LABEL,
  directDamageShowsShareOfTotal,
} from '@/pages/national/risk/infrastructure-network/directDamageCopy';
import { useInfrastructureNetworkRiskControls } from '@/pages/national/risk/infrastructure-network/infrastructureNetworkRiskAtoms';
import { useDirectDamageMetrics } from '@/pages/national/risk/infrastructure-network/useDirectDamageMetrics';
import { useDirectDamageShareByAdmId } from '@/pages/national/risk/infrastructure-network/useDirectDamageShareByAdmId';
import { peoplePercentFormatter } from '@/pages/national/shared/format/peopleFormat';
import {
  compactUsdFormatter,
  longUsdFormatter,
  USD_PER_YEAR_LABEL,
} from '@/pages/national/shared/format/usdFormat';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillSizeDualReadout } from '@/pages/national/shared/series/nationalFillCaptions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type DirectDamageFill = {
  data: readonly NationalAdminRow[];
  scale: SequentialColorScale | null;

  /** Same label as the in-card legend. */
  sliceLabel: string;
  /** Ranking size legend. */
  sizeLegendLabel: string;
  /** Size dual for subset road classes; omit otherwise. */
  sizeDualReadout?: NationalFillSizeDualReadout;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

/**
 * Direct-damage encoding for the shared country choropleth.
 * Hazard, infrastructure type, and road class drive the map and ranking.
 * Color scale is observed min–max, zeros included. Metric is EAD only.
 * Owns Size dual readouts for subset road classes (share of All).
 */
export function useDirectDamageFill(iso3: NationalIso3): DirectDamageFill {
  const fillEnabled = useNationalLayerSeriesEnabled(NATIONAL_LAYER_IDS.directDamage);
  const { adminLevel } = useNationalAdminLevel();
  const { hazard, infrastructureType } = useInfrastructureNetworkRiskControls();
  const { roadClass } = useDirectDamageLayerControls();
  const assetClass = infrastructureType === 'road' ? roadClass : ('all' as const);
  const showsShareOfTotal = directDamageShowsShareOfTotal(infrastructureType, assetClass);
  const metrics = useDirectDamageMetrics(
    iso3,
    adminLevel,
    hazard,
    infrastructureType,
    assetClass,
    fillEnabled,
  );
  const shareByAdmId = useDirectDamageShareByAdmId(iso3, fillEnabled && showsShareOfTotal);
  const data = metrics.data?.regions ?? EMPTY_NATIONAL_REGIONS;
  const sliceLabel = DIRECT_DAMAGE_METRIC_LABEL;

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

  const readoutForAdmId = useCallback(
    (admId: string, value: number) => {
      if (!showsShareOfTotal) {
        return null;
      }
      return absoluteShareSizeDualReadout({
        value,
        total: shareByAdmId.totalByAdmId.get(admId),
        formatValue: compactUsdFormatter,
        formatShare: peoplePercentFormatter,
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
    formatValue: compactUsdFormatter,
    formatBarEnd: compactUsdFormatter,
    formatCalloutValue: longUsdFormatter,
    noDataLabel: NO_DATA_LABEL,
    sliceLabel,
    sizeLegendLabel: USD_PER_YEAR_LABEL,
    sizeDualReadout,
    ...pending,
    isFetching: pending.isFetching || shareByAdmId.isFetching,
  };
}
