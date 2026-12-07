import type { Feature } from 'geojson';

import type { FeatureRefResolver } from '@/lib/portolano/interaction/featurePickTypes';

/**
 * Builds a FeatureRefResolver that reads feature ids via `getFeatureId` and
 * tags them with the caller slot `layerId`.
 */
export function createFeatureIdResolver(
  layerId: string,
  getFeatureId: (feature: Feature) => string,
): FeatureRefResolver {
  return (object: unknown) => {
    if (!object || typeof object !== 'object') {
      return null;
    }
    const featureId = getFeatureId(object as Feature);
    if (!featureId) {
      return null;
    }
    return { layerId, featureId };
  };
}
