import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * Flood-protection card ids — match layer path segments and
 * ``NATIONAL_LAYER_IDS`` for Existing Flood Protection and River Network Context.
 */
export type FloodCardId =
  typeof NATIONAL_LAYER_IDS.existingFloodProtection | typeof NATIONAL_LAYER_IDS.riverNetworkContext;
