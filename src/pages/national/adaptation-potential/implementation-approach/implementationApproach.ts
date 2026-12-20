import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import {
  CHART_BASELINE_COLOR,
  CHART_PEER_COLOR,
} from '@/lib/playfair/legend/panel/chartLegendColors';

/**
 * Cost approach options shared by Slope Vegetation, Mangroves, and River Catchment Restoration.
 * The spec gives Slope Vegetation no title, so that card uses River Catchment Restoration’s label and info.
 * Mangroves keeps its own restoration label and info.
 * Values are the linked-data ids. Visible names are title case.
 * The spec names no default; the first option is the initial value.
 */

export const PLANTING_APPROACH_LABEL = 'Planting Approach';

export const PLANTING_APPROACH_INFO = 'Select the planting approach used to estimate costs.';

export type ImplementationApproach = 'natural_regeneration' | 'native_planting';

const IMPLEMENTATION_APPROACH_LABEL = {
  natural_regeneration: 'Natural Regeneration',
  native_planting: 'Native Planting',
} as const satisfies Record<ImplementationApproach, string>;

export const IMPLEMENTATION_APPROACH_OPTIONS: SegmentedControlOption<ImplementationApproach>[] = (
  Object.keys(IMPLEMENTATION_APPROACH_LABEL) as ImplementationApproach[]
).map((id) => ({
  id,
  label: IMPLEMENTATION_APPROACH_LABEL[id],
}));

/**
 * Regeneration blue + planting turquoise — peers, not valenced “good”.
 * Use whenever the two planting approaches are painted as a peer pair
 * (Cost class dual subplots + Catchment two-bar chart).
 */
export const IMPLEMENTATION_APPROACH_COLOR: Record<ImplementationApproach, string> = {
  natural_regeneration: CHART_BASELINE_COLOR,
  native_planting: CHART_PEER_COLOR,
};

/** Planting-control name. Map and ranking titles use the same words. */
export function implementationApproachLabel(approach: ImplementationApproach): string {
  return IMPLEMENTATION_APPROACH_LABEL[approach];
}
