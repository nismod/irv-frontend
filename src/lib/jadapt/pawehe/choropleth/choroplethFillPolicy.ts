import type { Color } from '@deck.gl/core';

import type { ContinuousColorScale } from '@/lib/playfair/scales/channels/color/colorScaleTypes';
import { cssColorToDeckColor } from '@/lib/portolano/color/cssColorToDeckColor';
import type { ChoroplethFillPolicy } from '@/lib/portolano/layers/choropleth/choroplethTypes';

/** Fill alpha so basemap detail stays visible under the sequential ramp. */
export const CHOROPLETH_FILL_ALPHA = 230;

/** Neutral gray. A blue-tinted gray reads as another step on the ramp. */
const NO_DATA_RGB = [180, 180, 180] as const;

/** Fill used when a value is missing or a CSS color cannot be parsed. */
export const CHOROPLETH_NO_DATA_COLOR: Color = [
  NO_DATA_RGB[0],
  NO_DATA_RGB[1],
  NO_DATA_RGB[2],
  CHOROPLETH_FILL_ALPHA,
];

/** Same no-data swatch for legend rows, which take a CSS color. */
export const CHOROPLETH_NO_DATA_CSS = `rgb(${NO_DATA_RGB[0]}, ${NO_DATA_RGB[1]}, ${NO_DATA_RGB[2]})`;

const OUTLINE_FILL: Color = [0, 0, 0, 0];

/** Transparent fill — geography only, no metric layer. */
export const CHOROPLETH_OUTLINE_FILL_POLICY: ChoroplethFillPolicy = {
  getFillColor: () => OUTLINE_FILL,
  updateTriggers: ['outline'],
};

/** Gray fill — fill-intent without a scale (pending, empty, missing-all). */
export const CHOROPLETH_NO_DATA_FILL_POLICY: ChoroplethFillPolicy = {
  getFillColor: () => CHOROPLETH_NO_DATA_COLOR,
  updateTriggers: ['no-data'],
};

/**
 * Deck fill for a playfair continuous color scale (sequential or diverging).
 * Null and non-finite values use the no-data fill. `updateTriggers` includes
 * the domain and endpoint colors so the fill rebuilds when the scale changes
 * without a row-count change.
 */
export function choroplethFillPolicy(scale: ContinuousColorScale): ChoroplethFillPolicy {
  const [min, max] = scale.domain;

  return {
    getFillColor: (_feature, value) => {
      if (value == null || !Number.isFinite(value)) {
        return CHOROPLETH_NO_DATA_COLOR;
      }
      return (
        cssColorToDeckColor(scale.getColor(value), CHOROPLETH_FILL_ALPHA) ??
        CHOROPLETH_NO_DATA_COLOR
      );
    },
    updateTriggers: [min, max, scale.getColor(min), scale.getColor(max)],
  };
}
