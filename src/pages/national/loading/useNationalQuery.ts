import {
  useQuery,
  type QueryFunction,
  type QueryKey,
  type UseQueryResult,
} from '@tanstack/react-query';

import { NATIONAL_QUERY_OPTIONS } from '@/pages/national/api/nationalApi';

export type UseNationalQueryOptions<TQueryFnData, TQueryKey extends QueryKey = QueryKey> = {
  queryKey: TQueryKey;
  queryFn: QueryFunction<TQueryFnData, TQueryKey>;
  enabled?: boolean;
};

/**
 * National tabular/geo fetch with shared stale, gc, and retry.
 * Does not paint previous query-key rows (see `NATIONAL_QUERY_OPTIONS`).
 */
export function useNationalQuery<TQueryFnData, TQueryKey extends QueryKey = QueryKey>({
  queryKey,
  queryFn,
  enabled = true,
}: UseNationalQueryOptions<TQueryFnData, TQueryKey>): UseQueryResult<TQueryFnData, Error> {
  return useQuery({
    queryKey,
    queryFn,
    enabled,
    ...NATIONAL_QUERY_OPTIONS,
  });
}
