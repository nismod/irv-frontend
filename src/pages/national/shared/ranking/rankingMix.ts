import type { RankedStackPart } from '@/lib/playfair/charts/band/stacked/buildRankedStackedBarItems';

/**
 * Mix payload for Magnitude ↔ Mix ranking charts.
 *
 * Mix is a 100% categorical composition stack of the same ranked places
 * (zeros kept for Size parity); sort still follows the magnitude series.
 * Every part uses the shared segment palette (same ladder as doughnut).
 * Prefetch while Mix is allowed, not only while Mix is showing.
 *
 * Offer Mix only for aggregate categorical rankings (Total / All, wind
 * exclusive bands, wealth q1–q5). Omit this payload for Magnitude-only
 * (subset map modes, Poorest 40%, Cat 5+, and layers with no partition).
 *
 * The Mix legend is a read-only color key plus an End label for **tip**
 * map-metric figures. Mix subcategory absolute units live in tooltips
 * (not the End label). Category / sector changes live on the layer card,
 * detail panel, or doughnut, not the ranking legend.
 */
export type RankingMix = {
  segments: readonly { id: string; label: string }[];
  partsByAdmId: ReadonlyMap<string, readonly RankedStackPart[]>;
  isFetching: boolean;
  isError: boolean;
};
