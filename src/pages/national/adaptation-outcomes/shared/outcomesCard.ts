import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/** Adaptation Outcomes layer ids that share the outcomes metrics shell. */
export type OutcomesCardId =
  | typeof NATIONAL_LAYER_IDS.dryProofing
  | typeof NATIONAL_LAYER_IDS.floodProtection
  | typeof NATIONAL_LAYER_IDS.relocation;

export const OUTCOMES_CARD_PATH: Record<OutcomesCardId, string> = {
  [NATIONAL_LAYER_IDS.dryProofing]: 'dry-proofing',
  [NATIONAL_LAYER_IDS.floodProtection]: 'flood-protection',
  [NATIONAL_LAYER_IDS.relocation]: 'relocation',
};
