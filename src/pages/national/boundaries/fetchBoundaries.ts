import type { Feature, FeatureCollection } from 'geojson';

import { fetchNationalJson } from '@/pages/national/api/nationalApi';
import type { NationalAdminLevel } from '@/pages/national/catalogue/nationalAdminLevel';
import type { NationalIso3 } from '@/pages/national/catalogue/nationalIso3';

/** Admin-unit FeatureCollection for one country and grain. */
export function boundariesPath(iso3: NationalIso3, level: NationalAdminLevel): string {
  return `/boundaries/${iso3}/${level}`;
}

export function fetchBoundaries(
  iso3: NationalIso3,
  level: NationalAdminLevel,
  signal?: AbortSignal,
): Promise<FeatureCollection> {
  return fetchNationalJson<FeatureCollection>(boundariesPath(iso3, level), {
    signal,
  });
}

/** Admin unit joined to a metric. `value` is null on outlines. */
export type NationalAdminRow = {
  adm_id: string;
  name: string;
  value: number | null;
};

/** Join key. The API sets GeoJSON `id` and `properties.adm_id`. */
export function nationalFeatureAdmId(feature: Feature): string {
  const fromProperties = feature.properties?.adm_id;
  if (typeof fromProperties === 'string' && fromProperties.length > 0) {
    return fromProperties;
  }

  return feature.id == null ? '' : String(feature.id);
}

export function nationalAdminRowId(row: NationalAdminRow): string {
  return row.adm_id;
}

export function nationalAdminRowName(row: NationalAdminRow): string {
  return row.name;
}

export function nationalAdminRowValue(row: NationalAdminRow): number | null {
  return row.value;
}

/** Name hover rows from the country polygons — no metric. */
export function nationalOutlineRows(boundaries: FeatureCollection | null): NationalAdminRow[] {
  if (boundaries == null) {
    return [];
  }

  return boundaries.features.map((feature) => {
    const adm_id = nationalFeatureAdmId(feature);
    const rawName = feature.properties?.name;
    const name = typeof rawName === 'string' && rawName.length > 0 ? rawName : adm_id;
    return { adm_id, name, value: null };
  });
}
