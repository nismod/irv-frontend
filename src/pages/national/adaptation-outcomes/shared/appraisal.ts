/**
 * Client-side adaptation appraisal math for Outcomes choropleths.
 *
 * Assumptions:
 * - Adaptation cost is a single capital outlay at year 0 (present value = C).
 * - Benefits are a constant annual flow B for T appraisal years.
 * - NPV(benefits) = B × a(r, T) where a is the annuity factor
 *   a = T when r = 0, else (1 − (1+r)^−T) / r.
 * - BCR = NPV(benefits) / C when C > 0; otherwise null.
 * - CER = C / (T × AAE avoided). Discount is not applied.
 * - Flood-protection published `million_usd` costs convert to USD via × 1e6
 *   before comparing to `usd_per_year` benefits.
 */

export function discountRateFraction(label: string): number {
  const trimmed = label.trim().replace(/%$/, '');
  const percent = Number(trimmed);
  if (!Number.isFinite(percent)) {
    throw new Error(`invalid discount rate label: ${label}`);
  }
  return percent / 100;
}

/**
 * Present-value factor for a level annual flow over `years` at rate `r`
 * (fraction, e.g. 0.03).
 */
export function annuityPresentValueFactor(rate: number, years: number): number {
  if (!Number.isFinite(rate) || !Number.isFinite(years) || years < 0) {
    return Number.NaN;
  }
  if (years === 0) {
    return 0;
  }
  if (rate === 0) {
    return years;
  }
  return (1 - (1 + rate) ** -years) / rate;
}

/** NPV of a constant annual benefit flow. */
export function npvAnnualBenefit(annualBenefit: number, rate: number, years: number): number {
  return annualBenefit * annuityPresentValueFactor(rate, years);
}

/** Year-0 capital cost is already present value. */
export function npvCapitalCost(cost: number): number {
  return cost;
}

/**
 * Benefit–cost ratio. Null when cost is not a positive finite number.
 */
export function benefitCostRatio(npvBenefits: number, npvCost: number): number | null {
  if (!Number.isFinite(npvBenefits) || !Number.isFinite(npvCost) || npvCost <= 0) {
    return null;
  }
  return npvBenefits / npvCost;
}

/** Dry-proofing: published m² × user unit cost (USD/m²) → USD capital. */
export function dryProofingCapitalCost(areaM2: number, unitCostPerM2: number): number {
  return areaM2 * unitCostPerM2;
}

/** Relocation: published capstock × multiplier → USD capital. */
export function relocationCapitalCost(capstockUsd: number, multiplier: number): number {
  return capstockUsd * multiplier;
}

/** Flood-protection published cost in `million_usd` → USD. */
export function floodProtectionCostUsd(millionUsd: number): number {
  return millionUsd * 1_000_000;
}

/**
 * Cost-effectiveness: year-0 capital over undiscounted person-years of
 * avoided exposure. Null if any input is not a positive finite number.
 */
export function costEffectivenessRatio(
  year0Cost: number,
  annualAvoidedPeople: number,
  appraisalYears: number,
): number | null {
  if (
    !Number.isFinite(year0Cost) ||
    !Number.isFinite(annualAvoidedPeople) ||
    !Number.isFinite(appraisalYears) ||
    year0Cost <= 0 ||
    annualAvoidedPeople <= 0 ||
    appraisalYears <= 0
  ) {
    return null;
  }
  return year0Cost / (appraisalYears * annualAvoidedPeople);
}
