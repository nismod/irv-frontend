import type { StyleSpecification } from 'maplibre-gl';

import { bundledBaseManifest } from '@/lib/portolano/base/styles/bundledBaseManifest';
import type { BundledStyleDefinition } from '@/lib/portolano/base/styles/bundledStyle';
import cartoDarkMatterStyleJson from '@/lib/portolano/base/styles/carto-dark-matter-style.json';
import defaultBaseStyleJson from '@/lib/portolano/base/styles/default-base-style.json';

/**
 * Default portolano bundled basemap — Positron+satellite light style and Carto
 * Dark Matter, with shared visibility groups from `bundledBaseManifest`.
 * Dark chroma injects the satellite raster from the light style at resolve time.
 *
 * Sync `carto-dark-matter-style.json` from:
 * https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json
 */
export const defaultBundledDefinition = {
  themeStyles: {
    light: defaultBaseStyleJson as StyleSpecification,
    dark: cartoDarkMatterStyleJson as StyleSpecification,
  },
  ...bundledBaseManifest,
} satisfies BundledStyleDefinition;
