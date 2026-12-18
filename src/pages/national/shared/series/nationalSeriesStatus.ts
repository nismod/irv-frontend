/**
 * Shared national series status copy (ranking charts).
 * Failure chrome: UnavailableStatus on the layer card and on StatBlock /
 * ChartSection headers. Profile and curve panels use layer-specific tooltip sentences.
 */
export const NATIONAL_SERIES_LOADING = 'Loading…';

export const NATIONAL_SERIES_EMPTY = 'No regions to show for this selection.';

export const NATIONAL_SERIES_ERROR = 'Could not load this layer.';

/**
 * Ranking / series empty-slot message from fetch state.
 * Settled error → silent (header Unavailable is the signal).
 * Pending → loading copy. Settled empty → empty copy.
 */
export function nationalSeriesEmptyState({
  isFetching,
  isError,
}: {
  isFetching: boolean;
  isError: boolean;
}): string {
  if (isError) {
    return '';
  }
  if (isFetching) {
    return NATIONAL_SERIES_LOADING;
  }
  return NATIONAL_SERIES_EMPTY;
}
