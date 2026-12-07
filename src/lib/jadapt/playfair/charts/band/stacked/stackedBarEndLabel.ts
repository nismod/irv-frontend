import type { StackedBarItem } from '@/lib/playfair/charts/shared/interaction/chartTypes';

/** Text at the end of a stacked bar, optionally in one segment's color. */
export type StackedBarEndLabel = {
  text: string;
  /** Segment color when the label names one part of the stack. */
  fill?: string;
};

/**
 * End label for one segment: its formatted value in that segment's color.
 * A null or missing value omits the label. Zero is still labeled.
 */
export function stackedBarSegmentEndLabel(
  item: StackedBarItem,
  segmentId: string,
  format: (value: number) => string,
): StackedBarEndLabel | null {
  const segment = item.segments.find((entry) => entry.id === segmentId);
  if (segment?.value == null) {
    return null;
  }
  return segment.color == null
    ? { text: format(segment.value) }
    : { text: format(segment.value), fill: segment.color };
}
