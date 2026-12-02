import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';

type MapLibreMap = NonNullable<ReturnType<NonNullable<BaseMapRef['current']>['getMap']>>;

/** MapLibre methods required by camera commands and viewport bake. */
export type LiveMapInstance = Pick<
  MapLibreMap,
  | 'getCenter'
  | 'getZoom'
  | 'getBearing'
  | 'getPitch'
  | 'getPadding'
  | 'project'
  | 'unproject'
  | 'flyTo'
  | 'fitBounds'
  | 'easeTo'
  | 'jumpTo'
  | 'cameraForBounds'
>;
