export type MvtLineWidthProps = {
  lineWidthUnits: 'meters';
  lineJointRounded: true;
  lineCapRounded: true;
  getLineWidth: number;
  lineWidthMinPixels: number;
  lineWidthMaxPixels: number;
};

export type MvtLineWidthArgs = {
  /** Geographic stroke width in meters. */
  widthMeters?: number;
  widthMinPixels?: number;
  widthMaxPixels?: number;
};

/**
 * Meter-based line width with a screen-pixel clamp.
 * Callers pass meters — not numbered levels.
 */
export function mvtLineWidthProps({
  widthMeters = 60,
  widthMinPixels = 1,
  widthMaxPixels = 6,
}: MvtLineWidthArgs = {}): MvtLineWidthProps {
  return {
    lineWidthUnits: 'meters',
    lineJointRounded: true,
    lineCapRounded: true,
    getLineWidth: widthMeters,
    lineWidthMinPixels: widthMinPixels,
    lineWidthMaxPixels: widthMaxPixels,
  };
}
