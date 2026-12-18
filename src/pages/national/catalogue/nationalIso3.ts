/**
 * National country catalogue.
 * The ISO3 path segment is the shareable country identity; session does not
 * mirror it. Query stays `drawer`, `layers`, and `admin`.
 */

export const NATIONAL_ISO3_IDS = ['ken', 'moz'] as const;

export type NationalIso3 = (typeof NATIONAL_ISO3_IDS)[number];

export const DEFAULT_NATIONAL_ISO3: NationalIso3 = 'ken';

export const NATIONAL_ISO3_LABELS: Record<NationalIso3, string> = {
  ken: 'Kenya',
  moz: 'Mozambique',
};

/** Opening map focus. Bounds are [west, south, east, north]. */
export type NationalIso3Focus = {
  bounds: [number, number, number, number];
};

/** Pinch and scroll will not go wider than this. Large countries still fit. */
export const NATIONAL_MIN_ZOOM = 2;

/** Pinch and scroll will not go closer than this. Street-level is out. */
export const NATIONAL_MAX_ZOOM = 12;

/** Opening fit will not zoom out below this, even if the hole is small. */
export const NATIONAL_OPENING_MIN_ZOOM = 5;

/** Opening map focus per country. */
export const NATIONAL_ISO3_FOCUS: Record<NationalIso3, NationalIso3Focus> = {
  ken: {
    bounds: [33.91, -4.68, 41.907, 5.033],
  },
  moz: {
    bounds: [30.216, -26.868, 40.838, -10.473],
  },
};

const NATIONAL_ISO3_SET = new Set<string>(NATIONAL_ISO3_IDS);

/**
 * Trim and lowercase a path segment.
 * Returns null when the code is unknown so the route can redirect.
 */
export function parseNationalIso3(raw: string | undefined): NationalIso3 | null {
  if (!raw) {
    return null;
  }

  const normalized = raw.trim().toLowerCase();
  return NATIONAL_ISO3_SET.has(normalized) ? (normalized as NationalIso3) : null;
}

/** Path identity for a national country. Query stays drawer, layers, and admin. */
function nationalIso3Path(iso3: NationalIso3): string {
  return `/national/${iso3}`;
}

/** Country path plus the current query (`drawer`, `layers`, `admin`). */
export function nationalIso3Href(iso3: NationalIso3, search = ''): string {
  const query = search.replace(/^\?/, '');
  return query ? `${nationalIso3Path(iso3)}?${query}` : nationalIso3Path(iso3);
}
