/** d3 diverging scale wrapper — visx does not expose scaleDiverging. */

import { scaleDiverging } from 'd3-scale';
import type { ScaleDiverging } from 'd3-scale';

export type DivergingScaleConfig = {
  domain: [number, number];
  interpolator: (t: number) => string;
  clamp?: boolean;
};

/** Creates a diverging color scale with implicit midpoint at zero. */
export function createDivergingScale(config: DivergingScaleConfig): ScaleDiverging<string> {
  const [min, max] = config.domain;
  const scale = scaleDiverging<string>(config.interpolator).domain([min, 0, max]);
  if (config.clamp) {
    scale.clamp(true);
  }
  return scale;
}
