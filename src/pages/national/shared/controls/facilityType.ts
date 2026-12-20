import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import {
  CHART_BASELINE_COLOR,
  CHART_PEER_COLOR,
} from '@/lib/playfair/legend/panel/chartLegendColors';

/**
 * Hospitals vs schools shared by Vulnerability Accessibility and Risk
 * Social Infrastructure.
 *
 * Option labels are short sector nouns under the **Facility Type** heading
 * (`Healthcare` | `Schools`) — balanced for the segmented toggle and dense
 * chart chrome (subplot titles, figure dims). Data ids stay `hospitals` /
 * `schools`. Full “Healthcare Facilities” wording is the Exposure layer
 * title only, not this control.
 *
 * The first option is the initial value (no product default named).
 */
export type FacilityType = 'hospitals' | 'schools';

export const FACILITY_TYPE_LABEL = 'Facility Type';

export const FACILITY_TYPE_OPTIONS: SegmentedControlOption<FacilityType>[] = [
  { id: 'hospitals', label: 'Healthcare' },
  { id: 'schools', label: 'Schools' },
];

/**
 * Healthcare blue + schools turquoise — peers, not valenced “good”.
 * Product rule: whenever hospitals and schools are painted as a peer pair,
 * use this map. Do not reuse these tokens for travel mode (or other dims)
 * on those surfaces.
 */
export const FACILITY_TYPE_COLOR: Record<FacilityType, string> = {
  hospitals: CHART_BASELINE_COLOR,
  schools: CHART_PEER_COLOR,
};

/**
 * Facility Type option label for one id — same string on the sidebar
 * toggle, subplot titles, figure dims, selected captions, and tooltips.
 */
export function facilityTypeLabel(facilityType: FacilityType): string {
  return (FACILITY_TYPE_OPTIONS.find((option) => option.id === facilityType)?.label ??
    facilityType) as string;
}

/** True when `id` is a Facility Type option (e.g. continuous-line `seriesId`). */
export function isFacilityType(id: string | undefined): id is FacilityType {
  return FACILITY_TYPE_OPTIONS.some((option) => option.id === id);
}
