import type { Feature } from 'geojson';

/**
 * Feature id from an MVT / GeoJSON pick.
 * Prefers `properties[idProperty]`, then the Feature `id` (uniqueIdProperty).
 */
export function readMvtFeatureId(feature: Feature, idProperty: string): string {
  const fromProperties = feature.properties?.[idProperty];
  if (fromProperties != null && String(fromProperties).length > 0) {
    return String(fromProperties);
  }

  if (feature.id != null && String(feature.id).length > 0) {
    return String(feature.id);
  }

  return '';
}
