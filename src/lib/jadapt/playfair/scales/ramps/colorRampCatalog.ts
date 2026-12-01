/** Curated sequential and diverging color ramp registry. */

import {
  interpolateBlues,
  interpolateBrBG,
  interpolateGreens,
  interpolatePuBuGn,
  interpolatePuOr,
  interpolateRdBu,
  interpolateRdYlGn,
  interpolateViridis,
  interpolateYlGnBu,
  interpolateYlOrRd,
} from 'd3-scale-chromatic';

export type ColorRampKind = 'sequential' | 'diverging';

export type ColorRampDefinition = {
  id: string;
  label: string;
  kind: ColorRampKind;
  interpolator: (t: number) => string;
};

const SEQUENTIAL_RAMPS: ColorRampDefinition[] = [
  {
    id: 'YlOrRd',
    label: 'Yellow–Orange–Red',
    kind: 'sequential',
    interpolator: interpolateYlOrRd,
  },
  {
    id: 'YlGnBu',
    label: 'Yellow–Green–Blue',
    kind: 'sequential',
    interpolator: interpolateYlGnBu,
  },
  {
    id: 'Blues',
    label: 'Blues',
    kind: 'sequential',
    interpolator: interpolateBlues,
  },
  {
    id: 'Viridis',
    label: 'Viridis',
    kind: 'sequential',
    interpolator: interpolateViridis,
  },
  {
    id: 'PuBuGn',
    label: 'Purple–Blue–Green',
    kind: 'sequential',
    interpolator: interpolatePuBuGn,
  },
  {
    id: 'Greens',
    label: 'Greens',
    kind: 'sequential',
    interpolator: interpolateGreens,
  },
];

const DIVERGING_RAMPS: ColorRampDefinition[] = [
  {
    id: 'RdYlGn',
    label: 'Red–Yellow–Green',
    kind: 'diverging',
    interpolator: interpolateRdYlGn,
  },
  {
    id: 'RdBu',
    label: 'Red–Blue',
    kind: 'diverging',
    interpolator: interpolateRdBu,
  },
  {
    id: 'BrBG',
    label: 'Brown–Blue-Green',
    kind: 'diverging',
    interpolator: interpolateBrBG,
  },
  {
    id: 'PuOr',
    label: 'Purple–Orange',
    kind: 'diverging',
    interpolator: interpolatePuOr,
  },
];

const ALL_RAMPS: ColorRampDefinition[] = [...SEQUENTIAL_RAMPS, ...DIVERGING_RAMPS];
const rampById = new Map(ALL_RAMPS.map((ramp) => [ramp.id, ramp]));

export const DEFAULT_SEQUENTIAL_RAMP_ID = 'YlOrRd';
export const DEFAULT_DIVERGING_RAMP_ID = 'RdYlGn';

/** Pale to dark green. Use where a larger value is better. */
export const BENEFIT_SEQUENTIAL_RAMP_ID = 'Greens';

export function getColorRamp(id: string): ColorRampDefinition | undefined {
  return rampById.get(id);
}

export function listColorRampsForKind(kind: ColorRampKind): readonly ColorRampDefinition[] {
  return kind === 'diverging' ? DIVERGING_RAMPS : SEQUENTIAL_RAMPS;
}

export function listSequentialRamps(): readonly ColorRampDefinition[] {
  return listColorRampsForKind('sequential');
}

export function listDivergingRamps(): readonly ColorRampDefinition[] {
  return listColorRampsForKind('diverging');
}

/** Returns an interpolator for the ramp id, falling back to the kind default. */
export function resolveColorRampInterpolator(
  id: string,
  kind: ColorRampKind,
): (t: number) => string {
  const ramp = getColorRamp(id);
  if (ramp && ramp.kind === kind) {
    return ramp.interpolator;
  }

  const fallbackId = kind === 'diverging' ? DEFAULT_DIVERGING_RAMP_ID : DEFAULT_SEQUENTIAL_RAMP_ID;

  return getColorRamp(fallbackId)?.interpolator ?? interpolateYlOrRd;
}
