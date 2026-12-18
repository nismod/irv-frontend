import type {
  AppraisalPeriod,
  DiscountRate,
} from '@/pages/national/adaptation-outcomes/appraisal-parameters/appraisalParameters';
import type { FloodProtectionCost } from '@/pages/national/adaptation-outcomes/flood-protection/floodProtectionCopy';
import {
  benefitCostRatio,
  costEffectivenessRatio,
  discountRateFraction,
  dryProofingCapitalCost,
  floodProtectionCostUsd,
  npvAnnualBenefit,
  npvCapitalCost,
  relocationCapitalCost,
} from '@/pages/national/adaptation-outcomes/shared/appraisal';
import type { OutcomesProfileResponse } from '@/pages/national/adaptation-outcomes/shared/fetchOutcomes';
import type { OutcomesCardId } from '@/pages/national/adaptation-outcomes/shared/outcomesCard';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/** Live cost / appraisal knobs used to derive BCR and CER for one place. */
export type OutcomesAppraisalSession = {
  discountRate: DiscountRate;
  appraisalPeriod: AppraisalPeriod;
  unitCost?: number;
  costMultiplier?: number;
  floodCost?: FloodProtectionCost;
};

/**
 * Derived appraisal KPIs for one Outcomes profile place (country or pin).
 * Not published metrics — computed from cost + stack totals + session.
 */
export type OutcomesAppraisalFigures = {
  bcr: number | null;
  cer: number | null;
};

function factValue(fact: { value: number | null } | null | undefined): number | null {
  const value = fact?.value;
  if (value == null || !Number.isFinite(value)) {
    return null;
  }
  return value;
}

function pickFloodMillionUsd(
  profile: OutcomesProfileResponse,
  floodCost: FloodProtectionCost,
): number | null {
  if (floodCost === 'lower') {
    return factValue(profile.cost_lower);
  }
  if (floodCost === 'upper') {
    return factValue(profile.cost_upper);
  }
  return factValue(profile.cost_quantity);
}

/**
 * Year-0 capital in USD for one place profile + live intervention session.
 * Flood cost band selects estimate / lower / upper published million_usd.
 */
export function outcomesYear0CapitalUsd(
  card: OutcomesCardId,
  profile: OutcomesProfileResponse,
  session: OutcomesAppraisalSession,
): number | null {
  if (card === NATIONAL_LAYER_IDS.floodProtection) {
    const millionUsd = pickFloodMillionUsd(profile, session.floodCost ?? 'central');
    if (millionUsd == null) {
      return null;
    }
    return floodProtectionCostUsd(millionUsd);
  }
  const quantity = factValue(profile.cost_quantity);
  if (quantity == null) {
    return null;
  }
  if (card === NATIONAL_LAYER_IDS.dryProofing) {
    if (session.unitCost == null) {
      return null;
    }
    return dryProofingCapitalCost(quantity, session.unitCost);
  }
  if (session.costMultiplier == null) {
    return null;
  }
  return relocationCapitalCost(quantity, session.costMultiplier);
}

/**
 * BCR and CER for any Outcomes profile `adm_id`.
 * BCR = NPV(economic `total` avoided) / capital (not the map Sector control).
 * CER = capital / (appraisal years × social `total` avoided); discount unused.
 */
export function outcomesAppraisalFigures(
  card: OutcomesCardId,
  profile: OutcomesProfileResponse | undefined,
  session: OutcomesAppraisalSession,
): OutcomesAppraisalFigures | null {
  if (profile == null) {
    return null;
  }
  const capital = outcomesYear0CapitalUsd(card, profile, session);
  const years = Number(session.appraisalPeriod);
  const rate = discountRateFraction(session.discountRate);
  const economicAvoided = factValue(profile.economic.total?.avoided);
  const socialAvoided = factValue(profile.social.total?.avoided);

  return {
    bcr:
      capital == null || economicAvoided == null
        ? null
        : benefitCostRatio(npvAnnualBenefit(economicAvoided, rate, years), npvCapitalCost(capital)),
    cer:
      capital == null || socialAvoided == null
        ? null
        : costEffectivenessRatio(capital, socialAvoided, years),
  };
}
