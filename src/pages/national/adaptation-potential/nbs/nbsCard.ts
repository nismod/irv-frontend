import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';

/**
 * NBS card ids — match layer path segments and ``NATIONAL_LAYER_IDS`` values
 * for Slope Vegetation, Mangroves, and River Catchment Restoration.
 */
export type NbsCardId =
  | typeof NATIONAL_LAYER_IDS.slopeVegetation
  | typeof NATIONAL_LAYER_IDS.mangroves
  | typeof NATIONAL_LAYER_IDS.riverCatchmentRestoration;
