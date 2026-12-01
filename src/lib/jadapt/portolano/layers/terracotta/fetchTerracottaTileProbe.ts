/**
 * Probe one Terracotta XYZ tile URL (template already expanded to z/x/y).
 *
 * Success returns the sentinel `true` so TanStack Query can cache a defined
 * value — query functions must not resolve to `undefined`. Failure is
 * throw-only (non-OK HTTP); callers drive Unavailable from `isError`, not from
 * a missing return.
 */
export async function fetchTerracottaTileProbe(url: string, signal?: AbortSignal): Promise<true> {
  const response = await fetch(url, { signal, method: 'GET' });
  if (!response.ok) {
    throw new Error(`Terracotta tile probe ${response.status} for ${url}`);
  }
  return true;
}
