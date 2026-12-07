import { formatLegendDomainBounds } from '@/lib/playfair/format/bounds/scaleBound';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import { colorStopsToSvgStops } from '@/lib/playfair/scales/channels/color/colorStopsToSvgStops';
import type { SvgGradientStop } from '@/lib/playfair/scales/channels/color/colorStopsToSvgStops';
import type { TerracottaColormapEntry } from '@/lib/portolano/layers/terracotta/terracottaTypes';

/**
 * SVG ramp stops from stretched Terracotta entries.
 * Domain is the layer data range, not the normalized colormap.
 */
export function terracottaLegendStops(
  entries: readonly TerracottaColormapEntry[],
  range: readonly [number, number],
): SvgGradientStop[] {
  return colorStopsToSvgStops(entries, [range[0], range[1]]);
}

/**
 * Endpoint labels for a terracotta stretch range.
 * `rangeTruncated` marks saturation (≤ / ≥) at that end.
 */
export function terracottaLegendBoundLabels(
  range: readonly [number, number],
  rangeTruncated: readonly [boolean, boolean] | undefined,
  formatValue: NumberFormatter,
): { minLabel: string; maxLabel: string } {
  return formatLegendDomainBounds(
    [range[0], range[1]],
    {
      minInclusive: rangeTruncated?.[0] ?? false,
      maxInclusive: rangeTruncated?.[1] ?? false,
    },
    formatValue,
  );
}
