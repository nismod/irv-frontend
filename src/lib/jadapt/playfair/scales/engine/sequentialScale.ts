/** d3 sequential scale wrapper — visx does not expose scaleSequential. */

import { scaleSequential } from 'd3-scale';
import type { ScaleSequential } from 'd3-scale';

export type SequentialScaleConfig = {
  domain: [number, number];
  interpolator: (t: number) => string;
  clamp?: boolean;
};

/** Creates a sequential color scale mapping domain values to CSS color strings. */
export function createSequentialScale(config: SequentialScaleConfig): ScaleSequential<string> {
  const scale = scaleSequential<string>(config.interpolator).domain(config.domain);
  if (config.clamp) {
    scale.clamp(true);
  }
  return scale;
}
