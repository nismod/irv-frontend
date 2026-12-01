/** Pending encoding fetch in a card legend slot. */
export const LEGEND_STATUS_LOADING = 'Loading…';

/** Settled empty encoding in a card legend slot. */
export const LEGEND_STATUS_EMPTY = 'No data';

/** Settled encoding failure in a card legend slot (not the header badge). */
export const LEGEND_STATUS_UNAVAILABLE = 'Data unavailable';

/**
 * Tooltip detail for mukhda `UnavailableStatus` on a layer card header.
 * Driven by paint readiness via `useLayerCardChrome` — visible chip stays “Unavailable”.
 */
export const LAYER_CARD_UNAVAILABLE_DETAIL = 'Could not load this layer.';
