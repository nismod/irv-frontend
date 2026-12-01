import {
  resolveBundledStyle,
  type MapChroma,
  type ResolvedBundledStyle,
  type StyleBackground,
} from '@/lib/portolano/base/styles/bundledStyle';
import { defaultBundledDefinition } from '@/lib/portolano/base/styles/defaultBundledDefinition';

/** Story-facing basemap choice — not a parallel to UI theme. */
export const STORY_BASEMAP_PRESETS = ['light', 'dark', 'satellite'] as const;

export type StoryBasemapPreset = (typeof STORY_BASEMAP_PRESETS)[number];

export type StoryBasemapInput = {
  /** Which bundled surface to show. Default `"light"`. */
  preset?: StoryBasemapPreset;
  showLabels?: boolean;
};

function presetToVisibility(preset: StoryBasemapPreset): {
  background: StyleBackground;
  mapChroma: MapChroma;
} {
  if (preset === 'satellite') {
    return { background: 'satellite', mapChroma: 'dark' };
  }
  return { background: 'map', mapChroma: preset };
}

/**
 * Resolve the default bundled basemap for portolano stories.
 * Not a product catalog API — stories and tests only.
 *
 * Presets are map surfaces (`light` / `dark` / `satellite`), each with a fixed
 * `mapChroma`. Callers that sync UI theme to the map use `resolveMapChroma`
 * (satellite stays dark).
 */
export function storyBasemap({
  preset = 'light',
  showLabels = true,
}: StoryBasemapInput = {}): ResolvedBundledStyle & { mapChroma: MapChroma } {
  const { background, mapChroma } = presetToVisibility(preset);
  const resolved = resolveBundledStyle(
    defaultBundledDefinition,
    { background, showLabels },
    mapChroma,
  );

  return { ...resolved, mapChroma };
}
