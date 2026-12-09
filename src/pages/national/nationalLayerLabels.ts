import { RIVER_FLOODING_TITLE } from '@/pages/national/hazard/river-flooding/riverFloodingCopy';
import { TROPICAL_CYCLONE_WIND_TITLE } from '@/pages/national/hazard/tropical-cyclone-wind/tropicalCycloneWindCopy';
import { NATIONAL_LAYER_IDS, type NationalLayerId } from '@/pages/national/nationalLayers';

/**
 * Layer id → card title for registered stage layers.
 * Expand as more drawers mount.
 */
export const NATIONAL_LAYER_LABELS: Partial<Record<NationalLayerId, string>> = {
  [NATIONAL_LAYER_IDS.riverFlooding]: RIVER_FLOODING_TITLE,
  [NATIONAL_LAYER_IDS.tropicalCycloneWind]: TROPICAL_CYCLONE_WIND_TITLE,
};
