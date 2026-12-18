import type { FloodCardId } from '@/pages/national/adaptation-potential/flood/floodCard';
import { YEARS_LABEL } from '@/pages/national/adaptation-potential/flood/floodFormat';
import {
  URBANISATION_CLASS_OPTIONS,
  type UrbanisationClass,
} from '@/pages/national/adaptation-potential/river-network-context/riverNetworkContextCopy';
import { NATIONAL_LAYER_IDS } from '@/pages/national/catalogue/nationalLayers';
import { KM_LABEL } from '@/pages/national/shared/format/kmFormat';

/** Map / ranking measure noun (Protection Standard by Region). */
export const FLOOD_PROTECTION_CELL_LABEL = 'Protection Standard';

/**
 * Admin 0 ranking-metrics label — country figure only; subnational values
 * stay on the ranked bars (including a pinned row).
 */
export const FLOOD_PROTECTION_NATIONAL_CELL_LABEL = 'National Protection Standard';

/**
 * Tip for the national (Admin 0) Protection Standard StatCell.
 * Modal FLOPROS design return period for the country — not the pin.
 */
export const FLOOD_PROTECTION_NATIONAL_CELL_INFO =
  'Country-wide FLOPROS design return period (most common Admin 0 standard). Higher years mean protection against rarer floods.';

/** Ranking and chart noun for river length. The composition chart adds the split. */
export const RIVER_LENGTH_TITLE = 'River Length';

/**
 * Composition chart for river length. The place is the subtitle.
 * Does not repeat the urbanisation dropdown.
 */
export const FLOOD_URBANISATION_CHART_TITLE = `${RIVER_LENGTH_TITLE} by Urbanisation`;

export const FLOOD_URBANISATION_CHART_EMPTY = 'No river length by urbanisation for this place.';

/** Non-total urbanisation bands for the composition chart. */
export const FLOOD_URBANISATION_BANDS = [
  'rural',
  'town',
  'city',
] as const satisfies readonly UrbanisationClass[];

export function urbanisationClassLabel(urbanisation: UrbanisationClass): string {
  return (
    URBANISATION_CLASS_OPTIONS.find((option) => option.value === urbanisation)?.label ??
    urbanisation
  );
}

/** Size-legend unit for the active flood card. */
export function floodSizeLegendLabel(card: FloodCardId): string {
  switch (card) {
    case NATIONAL_LAYER_IDS.existingFloodProtection:
      return YEARS_LABEL;
    case NATIONAL_LAYER_IDS.riverNetworkContext:
      return KM_LABEL;
  }
}

/**
 * Ranking title — measure only. Size legend carries `years` / `km`.
 * Urbanisation stays on card controls / subtitles.
 */
export function floodSliceLabel(card: FloodCardId): string {
  switch (card) {
    case NATIONAL_LAYER_IDS.existingFloodProtection:
      return FLOOD_PROTECTION_CELL_LABEL;
    case NATIONAL_LAYER_IDS.riverNetworkContext:
      return RIVER_LENGTH_TITLE;
  }
}

export type FloodUrbanisationBand = (typeof FLOOD_URBANISATION_BANDS)[number];

/**
 * Categorical Mix stack / legend — same order as the urbanisation chart.
 * Mix is 100% of rural + town + city; published total may be larger.
 * Ranking Mix is All/total-only; rural/town/city map modes stay Size.
 */
export const FLOOD_MIX_SEGMENTS = FLOOD_URBANISATION_BANDS.map((id) => ({
  id,
  label: urbanisationClassLabel(id),
}));

/**
 * Ranking Size|Mix on River Network Context when urbanisation is All/total.
 * Existing Flood Protection is a years standard with no partition.
 * Rural / town / city stay Magnitude-only.
 */
export function floodAllowsRankingMix(
  card: FloodCardId,
  urbanisation: UrbanisationClass | null | undefined,
): boolean {
  return card === NATIONAL_LAYER_IDS.riverNetworkContext && urbanisation === 'total';
}
