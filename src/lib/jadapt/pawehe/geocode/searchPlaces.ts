import type { CameraCenter } from '@/lib/portolano/camera/cameraCommandTypes';

const NOMINATIM_SEARCH_URL = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8';

type NominatimSearchResult = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  /** `[south, north, west, east]`. */
  boundingbox: string[];
};

/** One place hit. `bounds` is west/south/east/north for `resolveBoundsCameraCommand`. */
export type PlaceSearchHit = {
  id: string;
  label: string;
  center: CameraCenter;
  bounds: [west: number, south: number, east: number, north: number];
};

/** Injectable place search used by `StagePlaceSearchControl`. */
export type PlaceSearchFn = (query: string, signal?: AbortSignal) => Promise<PlaceSearchHit[]>;

function nominatimBoundsToWestSouthEastNorth(
  boundingbox: string[],
): PlaceSearchHit['bounds'] | null {
  if (boundingbox.length !== 4) {
    return null;
  }

  const [south, north, west, east] = boundingbox.map(Number);
  if (![south, north, west, east].every(Number.isFinite)) {
    return null;
  }

  return [west, south, east, north];
}

function toPlaceSearchHit(entry: NominatimSearchResult): PlaceSearchHit | null {
  const bounds = nominatimBoundsToWestSouthEastNorth(entry.boundingbox);
  const latitude = Number(entry.lat);
  const longitude = Number(entry.lon);
  if (!bounds || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }

  return {
    id: String(entry.place_id),
    label: entry.display_name,
    center: { longitude, latitude },
    bounds,
  };
}

/**
 * Nominatim adapter for `PlaceSearchFn`.
 *
 * A blank query returns `[]` and does not fetch. Uses the public OSM endpoint
 * from the browser, which cannot set a proper User-Agent — Nominatim’s usage
 * policy expects an identifying UA and about one request per second. Prefer a
 * product proxy or mock in apps; pass this explicitly when stories need live
 * search. Callers should debounce.
 */
export async function searchPlaces(query: string, signal?: AbortSignal): Promise<PlaceSearchHit[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const url = `${NOMINATIM_SEARCH_URL}&q=${encodeURIComponent(trimmed)}`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Place search failed');
  }

  const payload = (await response.json()) as NominatimSearchResult[];
  if (!Array.isArray(payload)) {
    throw new Error('Place search failed');
  }

  return payload.flatMap((entry) => {
    const hit = toPlaceSearchHit(entry);
    return hit ? [hit] : [];
  });
}
