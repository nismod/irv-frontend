import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/**
 * Track-label density under the slider.
 * - `default` — `data` step for dashboard chrome.
 * - `reading` — `label` step for wide or reading surfaces.
 *
 * The header readout stays on the `label` step in both presentations.
 */
export type SliderFieldPresentation = 'default' | 'reading';

export const sliderFieldClassName = 'w-full cursor-pointer py-0 data-disabled:cursor-not-allowed';

function markNumeralStep(presentation: SliderFieldPresentation): 'data' | 'label' {
  return presentation === 'reading' ? 'label' : 'data';
}

/** Header value at the end of the label row — label step, muted, tabular, field-label leading. */
export const sliderFieldReadoutClassName = cn(
  typeClassName({
    step: 'label',
    emphasis: 'muted',
    tabular: true,
  }),
  'leading-snug',
);

/** Landmark labels under the track. */
export function markedSliderLabelClassName(
  presentation: SliderFieldPresentation = 'default',
): string {
  return `absolute top-1/2 whitespace-nowrap ${typeClassName({
    step: markNumeralStep(presentation),
    tabular: true,
  })}`;
}

/** Row under the track. Reading needs the extra height so 14px labels are not clipped. */
export function markedSliderLabelRowClassName(
  presentation: SliderFieldPresentation = 'default',
): string {
  return presentation === 'reading' ? 'relative mt-1 h-5 w-full' : 'relative mt-1 h-4 w-full';
}
