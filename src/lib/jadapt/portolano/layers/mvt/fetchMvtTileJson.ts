/**
 * Load an MVT TileJSON document.
 * Throws when the response is not OK so TanStack Query can surface failure.
 */
export async function fetchMvtTileJson(url: string, signal?: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`TileJSON ${response.status} for ${url}`);
  }
  return response.json();
}
