/**
 * Applies search-param updates onto a pathname + current query.
 * `null` values delete the key.
 */
export function replaceSearchParams(
  pathname: string,
  searchParams: URLSearchParams,
  updates: Record<string, string | null>,
): string {
  const params = new URLSearchParams(searchParams);

  for (const [key, value] of Object.entries(updates)) {
    if (value === null) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
  }

  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
