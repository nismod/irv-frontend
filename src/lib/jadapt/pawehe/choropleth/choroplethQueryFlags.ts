/**
 * Fetch flags for choropleth geography / fill joins.
 * Shape matches common TanStack `useQuery` booleans; this module does not
 * import TanStack — callers map their query result in.
 *
 * Fetching, first-paint pending, and placeholder data all count as pending
 * so map paint does not join mismatched grains. Settled errors are not
 * pending (spinner off; readiness may still hold last coherent paint).
 */
export type ChoroplethQueryFlags = {
  isFetching: boolean;
  isPlaceholderData: boolean;
  /** No settled data for this key yet. */
  isPending: boolean;
  /** Settled failure — not a wait state. */
  isError: boolean;
};

/** True while the query should not drive a coherent choropleth join. */
export function isChoroplethQueryPending({
  isFetching,
  isPlaceholderData,
  isPending,
  isError,
}: ChoroplethQueryFlags): boolean {
  if (isError) {
    return false;
  }
  return isFetching || isPlaceholderData || isPending;
}

/** Map a query-shaped result into {@link ChoroplethQueryFlags}. */
export function choroplethQueryFlagsFromResult(query: {
  isFetching: boolean;
  isPlaceholderData: boolean;
  isPending: boolean;
  isError: boolean;
}): ChoroplethQueryFlags {
  return {
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    isPending: query.isPending,
    isError: query.isError,
  };
}
