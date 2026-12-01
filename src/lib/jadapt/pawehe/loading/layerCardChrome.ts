/** One paint-readiness input for a layer card header. */
export type LayerLoadStatus = {
  busy: boolean;
  error: boolean;
};

/**
 * OR-reduce paint loads for a layer card header.
 * Busy if any load is pending; error if any settled failed.
 * VisibilityCard already hides the badge while busy (`error && !busy`).
 */
export function combineLayerLoadStatuses(statuses: readonly LayerLoadStatus[]): LayerLoadStatus {
  return {
    busy: statuses.some((status) => status.busy),
    error: statuses.some((status) => status.error),
  };
}
