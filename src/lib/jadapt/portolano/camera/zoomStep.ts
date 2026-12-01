export type ZoomStepDirection = 'in' | 'out';

/** Next zoom after one control-stack step. Does not read or move the map. */
export function zoomStepTarget(zoom: number, direction: ZoomStepDirection): number {
  return direction === 'in' ? zoom + 1 : zoom - 1;
}
