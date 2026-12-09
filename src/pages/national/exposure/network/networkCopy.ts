import type { NetworkCard } from '@/pages/national/exposure/network/networkCard';
import { KM_LABEL } from '@/pages/national/shared/format/kmFormat';

/** Shared Recipe B copy for rail / power length cards. */

/** Size-legend / map-unit token. */
export const NETWORK_UNIT_LABEL = KM_LABEL;

/**
 * Measure nouns for ranking titles. Color legend appends `(km)` via
 * `nationalChoroplethLegendTitle`.
 */
const NETWORK_SLICE_MEASURE: Record<NetworkCard, string> = {
  rail: 'Rail Length',
  power: 'Power Length',
};

/** Ranking / hover measure title — unit lives on the size legend (`km`). */
export function networkSliceLabel(card: NetworkCard): string {
  return NETWORK_SLICE_MEASURE[card];
}

/**
 * Tip for the ranking inline Total metric (`Total Rail` / `Total Power`).
 * Always the selected country — ranking metrics use admin0 even when pinned.
 */
export function networkTotalCellInfo(card: NetworkCard): string {
  return card === 'rail'
    ? 'The total length of the rail network in the selected country.'
    : 'The total length of the electricity transmission network in the selected country.';
}
