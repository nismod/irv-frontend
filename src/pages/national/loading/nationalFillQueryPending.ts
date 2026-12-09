import {
  isNationalQueryPending,
  nationalQueryPendingFromResult,
  type NationalQueryPendingInput,
} from '@/pages/national/loading/nationalQueryPending';

/**
 * Pending flags for a fill hook when that overlay query is enabled.
 * Disabled layers report not-pending so inactive cards do not spin.
 * Settled errors clear busy (spinner off) and set `isError`.
 */
export function nationalFillQueryPending(
  enabled: boolean,
  query: {
    isFetching: boolean;
    isPlaceholderData: boolean;
    isPending: boolean;
    isError: boolean;
  },
): NationalQueryPendingInput {
  if (!enabled) {
    return {
      isFetching: false,
      isPlaceholderData: false,
      isPending: false,
      isError: false,
    };
  }
  const raw = nationalQueryPendingFromResult(query);
  return {
    // Collapse pending flavours so card / ranking busy can read `isFetching`.
    isFetching: isNationalQueryPending(raw),
    isPlaceholderData: raw.isPlaceholderData,
    isPending: raw.isPending,
    isError: raw.isError,
  };
}
