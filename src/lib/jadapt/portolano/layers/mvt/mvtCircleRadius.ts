export type MvtCircleRadiusProps = {
  pointRadiusUnits: 'meters';
  getPointRadius: number;
  pointRadiusMinPixels: number;
  pointRadiusMaxPixels: number;
};

export type MvtCircleRadiusArgs = {
  radiusMeters?: number;
  radiusMinPixels?: number;
  radiusMaxPixels?: number;
};

/**
 * Meter-based circle radius with a screen-pixel clamp.
 * Callers pass meters — not numbered levels.
 */
export function mvtCircleRadiusProps({
  radiusMeters = 1200,
  radiusMinPixels = 2,
  radiusMaxPixels = 4,
}: MvtCircleRadiusArgs = {}): MvtCircleRadiusProps {
  return {
    pointRadiusUnits: 'meters',
    getPointRadius: radiusMeters,
    pointRadiusMinPixels: radiusMinPixels,
    pointRadiusMaxPixels: radiusMaxPixels,
  };
}
