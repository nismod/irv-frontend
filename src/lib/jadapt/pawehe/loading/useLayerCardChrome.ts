import { LAYER_CARD_UNAVAILABLE_DETAIL } from '@/lib/pawehe/legend/legendStatusCopy';
import {
  combineLayerLoadStatuses,
  type LayerLoadStatus,
} from '@/lib/pawehe/loading/layerCardChrome';

export type LayerCardChrome = {
  /** Header spinner while any paint load is in flight. */
  busy: boolean;
  /** Header Unavailable when any paint load settled failed. */
  error: boolean;
  errorDetail: string;
};

/**
 * Header busy/error for a layer VisibilityCard from paint-readiness loads.
 * Encoding (legend) status is a separate Stage concern — do not pass it here.
 */
export function useLayerCardChrome(statuses: readonly LayerLoadStatus[]): LayerCardChrome {
  const combined = combineLayerLoadStatuses(statuses);
  return {
    busy: combined.busy,
    error: combined.error,
    errorDetail: LAYER_CARD_UNAVAILABLE_DETAIL,
  };
}
