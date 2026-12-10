/** Single-metric label on Risk Flood Risk Inequality. */
export const CONCENTRATION_INDEX_LABEL = 'Concentration Index';

export const CONCENTRATION_BASELINE_CI_LABEL = 'Baseline CI';

export const CONCENTRATION_ADAPTED_CI_LABEL = 'Adapted CI';

export const CONCENTRATION_CI_CHANGE_LABEL = 'CI Change';

/**
 * Shared CI meaning for the single Risk Concentration Index figure.
 * Outcomes Baseline / Adapted tips specialize this for each scenario.
 */
export const CONCENTRATION_INDEX_INFO =
  'How average annual flood exposure is distributed across people ranked from lower to higher wealth. Negative values indicate greater concentration among lower-wealth people.';

/** Outcomes Flood Risk Inequality — exposure distribution before adaptation. */
export const CONCENTRATION_BASELINE_CI_INFO =
  'Wealth distribution of average annual flood exposure before adaptation. Negative values indicate greater concentration among lower-wealth people.';

/**
 * Outcomes Flood Risk Inequality — exposure distribution after the selected
 * adaptation scenario (dry-proofing, flood protection, or relocation).
 */
export const CONCENTRATION_ADAPTED_CI_INFO =
  'Wealth distribution of average annual flood exposure after the selected adaptation scenario. Negative values indicate greater concentration among lower-wealth people.';

export const CONCENTRATION_CI_CHANGE_INFO =
  'Adapted minus baseline, as published. Positive is not an improvement by itself.';
