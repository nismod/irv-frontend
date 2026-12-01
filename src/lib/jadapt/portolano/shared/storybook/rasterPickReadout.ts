import type { RasterPick } from '@/lib/portolano/interaction/featurePickTypes';

/** Story-only — one-line additive raster sample. */
export function rasterPickReadout(picks: readonly RasterPick[]): string {
  if (picks.length === 0) {
    return 'Hover the raster';
  }

  return picks.map((pick) => `${pick.layerId} rgba(${pick.color.join(', ')})`).join(' · ');
}
