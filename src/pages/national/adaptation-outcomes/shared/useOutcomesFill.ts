import { useMemo } from 'react';

import {
  buildDivergingColorScale,
  buildSequentialColorScale,
} from '@/lib/playfair/scales/channels/color/colorScale';
import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';
import { BENEFIT_SEQUENTIAL_RAMP_ID } from '@/lib/playfair/scales/ramps/colorRampCatalog';

import { useDryProofingLayerControls } from '@/pages/national/adaptation-outcomes/dry-proofing/dryProofingAtoms';
import { useFloodProtectionLayerControls } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionAtoms';
import { useOutcomeDisplayControls } from '@/pages/national/adaptation-outcomes/outcome-display/outcomeDisplayAtoms';
import { useRelocationLayerControls } from '@/pages/national/adaptation-outcomes/relocation/relocationAtoms';
import {
  benefitCostRatio,
  discountRateFraction,
  dryProofingCapitalCost,
  floodProtectionCostUsd,
  npvAnnualBenefit,
  npvCapitalCost,
  relocationCapitalCost,
} from '@/pages/national/adaptation-outcomes/shared/appraisal';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import {
  bcrChartValue,
  outcomesBarEndFormatter,
  outcomesCalloutFormatter,
  outcomesRankingFilterLabel,
  outcomesSizeLegendLabel,
  outcomesSliceLabel,
  outcomesValueFormatter,
} from '@/pages/national/adaptation-outcomes/shared/outcomesFormat';
import {
  useOutcomesMetrics,
  type OutcomesMetricSession,
} from '@/pages/national/adaptation-outcomes/shared/useOutcomesMetrics';
import type { NationalAdminRow } from '@/pages/national/boundaries/fetchBoundaries';
import { useNationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';
import {
  NATIONAL_LAYER_IDS,
  useNationalLayerSeriesEnabled,
} from '@/pages/national/catalogue/nationalLayers';
import { nationalFillQueryPending } from '@/pages/national/loading/nationalFillQueryPending';
import type { NationalQueryPendingInput } from '@/pages/national/loading/nationalQueryPending';
import { NO_DATA_LABEL } from '@/pages/national/shared/profile/profileCellLabels';
import { EMPTY_NATIONAL_REGIONS } from '@/pages/national/shared/series/emptyNationalRegions';
import type { NationalFillValueDisplay } from '@/pages/national/shared/series/nationalFillValueDisplay';

export type OutcomesFill = {
  data: readonly NationalAdminRow[];
  scale: ContinuousColorScale | null;

  sliceLabel: string;
  sizeLegendLabel: string;
  /**
   * Ranking subtitle filter (sector / wealth) when the series is scoped.
   * Omit for Adaptation Cost (geography only).
   */
  rankingFilterLabel?: string;
} & NationalFillValueDisplay &
  NationalQueryPendingInput;

type OutcomesFillSession = OutcomesMetricSession & {
  unitCost?: number;
  multiplier?: number;
  discountRate: string;
  appraisalPeriod: string;
};

function outcomesFillSession(
  card: OutcomesCardId,
  display: ReturnType<typeof useOutcomeDisplayControls>,
  dryProofing: ReturnType<typeof useDryProofingLayerControls>,
  floodProtection: ReturnType<typeof useFloodProtectionLayerControls>,
  relocation: ReturnType<typeof useRelocationLayerControls>,
): OutcomesFillSession {
  const shared = {
    metric: display.metric,
    benefitKind: display.benefitKind,
    sector: display.sector,
    wealthGroup: display.wealthGroup,
    discountRate: display.discountRate,
    appraisalPeriod: display.appraisalPeriod,
  };
  switch (card) {
    case NATIONAL_LAYER_IDS.dryProofing:
      return { ...shared, unitCost: dryProofing.unitCost };
    case NATIONAL_LAYER_IDS.floodProtection:
      return {
        ...shared,
        floodCost: floodProtection.cost,
        urbanisation: floodProtection.urbanisation,
        designFlood: floodProtection.designFlood,
      };
    case NATIONAL_LAYER_IDS.relocation:
      return {
        ...shared,
        multiplier: relocation.costMultiplier,
        urbanisation: relocation.urbanisation,
      };
  }
}

function mapDerivedRegions(
  card: OutcomesCardId,
  session: OutcomesFillSession,
  primary: { regions: NationalAdminRow[] } | undefined,
  benefit: { regions: NationalAdminRow[] } | undefined,
): readonly NationalAdminRow[] {
  if (primary == null) {
    return EMPTY_NATIONAL_REGIONS;
  }
  const rate = discountRateFraction(session.discountRate);
  const years = Number(session.appraisalPeriod);

  if (session.metric === 'adaptation_benefits') {
    return primary.regions;
  }

  const benefitById = new Map(
    (benefit?.regions ?? EMPTY_NATIONAL_REGIONS).map((row) => [row.adm_id, row.value]),
  );

  return primary.regions.map((row) => {
    if (row.value == null || !Number.isFinite(row.value)) {
      return { ...row, value: null };
    }

    let capital = row.value;
    if (card === NATIONAL_LAYER_IDS.dryProofing) {
      capital = dryProofingCapitalCost(row.value, session.unitCost ?? 0);
    } else if (card === NATIONAL_LAYER_IDS.relocation) {
      capital = relocationCapitalCost(row.value, session.multiplier ?? 0);
    } else if (card === NATIONAL_LAYER_IDS.floodProtection) {
      capital = floodProtectionCostUsd(row.value);
    }

    const npvCost = npvCapitalCost(capital);

    if (session.metric === 'adaptation_cost') {
      return { ...row, value: npvCost };
    }

    const annualBenefit = benefitById.get(row.adm_id);
    if (annualBenefit == null || !Number.isFinite(annualBenefit)) {
      return { ...row, value: null };
    }
    const npvBenefits = npvAnnualBenefit(annualBenefit, rate, years);
    const bcr = benefitCostRatio(npvBenefits, npvCost);
    return {
      ...row,
      // Encode as BCR − 1 so diverging scales / center bars hinge at break-even.
      value: bcr == null ? null : bcrChartValue(bcr),
    };
  });
}

/** Dry-proofing choropleth. */
export function useDryProofingFill(iso3: NationalIso3): OutcomesFill {
  return useOutcomesFill(iso3, NATIONAL_LAYER_IDS.dryProofing);
}

/** Adaptation Outcomes flood-protection choropleth. */
export function useOutcomesFloodProtectionFill(iso3: NationalIso3): OutcomesFill {
  return useOutcomesFill(iso3, NATIONAL_LAYER_IDS.floodProtection);
}

/** Relocation choropleth. */
export function useRelocationFill(iso3: NationalIso3): OutcomesFill {
  return useOutcomesFill(iso3, NATIONAL_LAYER_IDS.relocation);
}

/**
 * Choropleth for one Outcomes scenario.
 * Metric and appraisal session is drawer-wide; intervention dims come from `card`.
 */
export function useOutcomesFill(iso3: NationalIso3, card: OutcomesCardId): OutcomesFill {
  // Metric plus all three scenario hooks stay mounted (Rules of Hooks).
  const display = useOutcomeDisplayControls();
  const dryProofing = useDryProofingLayerControls();
  const floodProtection = useFloodProtectionLayerControls();
  const relocation = useRelocationLayerControls();

  const session = useMemo(
    () => outcomesFillSession(card, display, dryProofing, floodProtection, relocation),
    [card, display, dryProofing, floodProtection, relocation],
  );

  const fillEnabled = useNationalLayerSeriesEnabled(card);
  const { adminLevel } = useNationalAdminLevel();
  const metrics = useOutcomesMetrics(card, iso3, adminLevel, session, fillEnabled);
  const data = useMemo(
    () => mapDerivedRegions(card, session, metrics.primary, metrics.benefit),
    [card, metrics.benefit, metrics.primary, session],
  );
  const sliceLabel = outcomesSliceLabel(session);
  const sizeLegendLabel = outcomesSizeLegendLabel(session);
  const rankingFilterLabel = outcomesRankingFilterLabel(session);

  const scale = useMemo(() => {
    const values = data.flatMap((row) =>
      row.value == null || !Number.isFinite(row.value) ? [] : [row.value],
    );
    if (values.length === 0) {
      return null;
    }
    if (session.metric === 'benefit_cost_ratio') {
      return buildDivergingColorScale(values);
    }
    return buildSequentialColorScale(values, {
      rampId: session.metric === 'adaptation_benefits' ? BENEFIT_SEQUENTIAL_RAMP_ID : undefined,
      domainSpec: {
        kind: 'continuous',
        mode: 'observed',
        filter: 'non-negative',
      },
    });
  }, [data, session.metric]);

  return {
    data,
    scale,
    formatValue: outcomesValueFormatter(session.metric, session.benefitKind),
    formatBarEnd: outcomesBarEndFormatter(session.metric, session.benefitKind),
    formatCalloutValue: outcomesCalloutFormatter(session.metric, session.benefitKind),
    noDataLabel: NO_DATA_LABEL,
    sliceLabel,
    sizeLegendLabel,
    rankingFilterLabel,
    ...nationalFillQueryPending(fillEnabled, metrics),
  };
}
