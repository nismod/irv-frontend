import type { SegmentedControlOption } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';

/**
 * Travel mode shared by Vulnerability Accessibility and Risk Accessibility.
 * Labels are the spec’s option lines. `motorised` is the spec spelling;
 * the accessibility API maps it to the CSV's `motorized`.
 * The spec names no default; the first option is the initial value.
 */
export type TravelMode = 'walking' | 'motorised';

export const TRAVEL_MODE_LABEL = 'Travel Mode';

export const TRAVEL_MODE_INFO =
  'Choose whether accessibility is calculated for pedestrian or motorised travel.';

export const TRAVEL_MODE_OPTIONS: SegmentedControlOption<TravelMode>[] = [
  { id: 'walking', label: 'Pedestrian' },
  { id: 'motorised', label: 'Motorised' },
];

/** Select / legend label for one travel mode. */
export function travelModeLabel(mode: TravelMode): string {
  return (TRAVEL_MODE_OPTIONS.find((option) => option.id === mode)?.label ?? mode) as string;
}
