import type { FloodProtectionCost } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import type {
  BenefitKind,
  OutcomeMetric,
  OutcomeSector,
  OutcomeWealthGroup,
} from '@/pages/national/adaptation-outcomes/outcome-metric/outcomeMetric';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

export type OutcomesPublishedMetric =
  | 'area_dry_proofed'
  | 'adaptation_cost'
  | 'capstock_relocated'
  | 'average_annual_loss'
  | 'average_annual_flood_exposure';

/** Series query statistics (profile stacks are separate adapted/avoided facts). */
export type OutcomesStatistic = 'estimate' | 'avoided' | 'lower' | 'upper';

/** One published series encoding for the outcomes HTTP API. */
export type OutcomesSeriesEncoding = {
  metric: OutcomesPublishedMetric;
  statistic: OutcomesStatistic;
  sector?: OutcomeSector;
  wealthGroup?: OutcomeWealthGroup;
};

/**
 * Map Metric UI + benefit controls to the published series used for benefits
 * choropleths (avoided AAL / exposure). Cost and BCR use separate quantity
 * encodings via `outcomesCostQuantityEncoding`.
 */
export function outcomesBenefitsEncoding(
  benefitKind: BenefitKind,
  sector: OutcomeSector,
  wealthGroup: OutcomeWealthGroup,
): OutcomesSeriesEncoding {
  if (benefitKind === 'economic') {
    return {
      metric: 'average_annual_loss',
      statistic: 'avoided',
      sector,
    };
  }
  return {
    metric: 'average_annual_flood_exposure',
    statistic: 'avoided',
    wealthGroup,
  };
}

/** Published cost quantity / cost statistic for capital outlay. */
export function outcomesCostQuantityEncoding(
  card: OutcomesCardId,
  floodCost: FloodProtectionCost = 'central',
): OutcomesSeriesEncoding {
  if (card === NATIONAL_LAYER_IDS.dryProofing) {
    return { metric: 'area_dry_proofed', statistic: 'estimate' };
  }
  if (card === NATIONAL_LAYER_IDS.relocation) {
    return { metric: 'capstock_relocated', statistic: 'estimate' };
  }
  const statistic: OutcomesStatistic = floodCost === 'central' ? 'estimate' : floodCost;
  return { metric: 'adaptation_cost', statistic };
}

/**
 * Series encodings required for the active Metric dropdown.
 * BCR always uses economic avoided benefits for the selected sector.
 */
export function outcomesDisplayEncodings(
  card: OutcomesCardId,
  metric: OutcomeMetric,
  benefitKind: BenefitKind,
  sector: OutcomeSector,
  wealthGroup: OutcomeWealthGroup,
  floodCost: FloodProtectionCost = 'central',
): {
  primary: OutcomesSeriesEncoding;
  benefitForBcr?: OutcomesSeriesEncoding;
} {
  if (metric === 'adaptation_benefits') {
    return {
      primary: outcomesBenefitsEncoding(benefitKind, sector, wealthGroup),
    };
  }
  if (metric === 'adaptation_cost') {
    return { primary: outcomesCostQuantityEncoding(card, floodCost) };
  }
  return {
    primary: outcomesCostQuantityEncoding(card, floodCost),
    benefitForBcr: outcomesBenefitsEncoding('economic', sector, wealthGroup),
  };
}
