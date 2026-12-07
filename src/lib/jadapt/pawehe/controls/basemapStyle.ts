import type { MapStyle } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/transparent/controls/catalog/MapStyleControlButton';
import type { StyleBackground } from '@/lib/portolano/base/styles/bundledStyle';

/**
 * Mukhda’s streets option is labeled “Map”. Portolano stores that choice as
 * background `"map"`. Satellite matches on both sides.
 */
export function mapStyleToBackground(style: MapStyle): StyleBackground {
  return style === 'satellite' ? 'satellite' : 'map';
}

/** Inverse of `mapStyleToBackground` for the mukhda control value. */
export function backgroundToMapStyle(background: StyleBackground): MapStyle {
  return background === 'satellite' ? 'satellite' : 'streets';
}
