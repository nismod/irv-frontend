import type { Color } from '@deck.gl/core';

/** Light / dark UI theme chroma for selection stroke — not basemap surface. */
export type ChoroplethUiChroma = 'light' | 'dark';

export type ChoroplethOutlineStyle = {
  getLineColor: Color;
  getLineWidth: number;
  lineWidthMinPixels: number;
};

/** Ephemeral hover stroke — white reads on light and dark fills. */
export const CHOROPLETH_HOVER_OUTLINE: ChoroplethOutlineStyle = {
  getLineColor: [255, 255, 255, 255],
  getLineWidth: 3,
  lineWidthMinPixels: 3,
};

/** Selection under a light UI theme — opaque near-black (`--foreground`). */
export const CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT: ChoroplethOutlineStyle = {
  getLineColor: [17, 17, 17, 255],
  getLineWidth: 3,
  lineWidthMinPixels: 3,
};

/** Selection under a dark UI theme — opaque near-white (`--foreground`). */
export const CHOROPLETH_SELECTION_OUTLINE_ON_DARK: ChoroplethOutlineStyle = {
  getLineColor: [250, 250, 250, 255],
  getLineWidth: 3,
  lineWidthMinPixels: 3,
};

/**
 * Hover + selection outline presets for the app UI theme.
 * Selection tracks UI chroma so it matches chart selection (`var(--foreground)`);
 * hover stays white on both. Pass theme from the shell — not basemap chroma.
 */
export function choroplethOutlineStylesForUiChroma(chroma: ChoroplethUiChroma): {
  hover: ChoroplethOutlineStyle;
  selection: ChoroplethOutlineStyle;
} {
  return {
    hover: CHOROPLETH_HOVER_OUTLINE,
    selection:
      chroma === 'dark'
        ? CHOROPLETH_SELECTION_OUTLINE_ON_DARK
        : CHOROPLETH_SELECTION_OUTLINE_ON_LIGHT,
  };
}
