import { useId, useMemo, type ReactNode } from 'react';

import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { LabeledField } from '@/lib/mukhda/components/bespoke/field/LabeledField';

import { MarkedSlider } from './MarkedSlider';
import { clampSliderIndex } from './markedSliderLayout';
import { sliderFieldReadoutClassName, type SliderFieldPresentation } from './sliderFieldStyles';

export type { SliderFieldPresentation };

type DiscreteSliderFieldProps = FieldInfoProps & {
  id?: string;
  label?: ReactNode;
  /** Index in `[0, stepCount - 1]`. */
  value: number;
  onValueChange: (value: number) => void;
  stepCount: number;
  /**
   * Full per-step labels (length must equal `stepCount` when provided).
   * Always used for the header readout and aria value text.
   */
  labels?: readonly string[];
  /**
   * When set, only these label strings appear under the track.
   * Ticks still render for every step. Header readout still uses the full
   * current step label. Omit to show every non-empty `labels` entry.
   */
  showLabelsFor?: readonly string[];
  /** Header readout for the current step. Defaults to that step's tick label. */
  formatValueReadout?: (label: string) => string;
  ariaLabel: string;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  /**
   * Track-label density under the slider.
   * Default is the dashboard `data` step. `reading` uses `label`.
   * The header readout stays on the `label` step.
   */
  presentation?: SliderFieldPresentation;
};

/**
 * Build under-track labels: keep allowlisted strings, blank the rest so
 * {@link MarkedSlider} still draws ticks but skips empty label nodes.
 */
function resolveTrackLabels(
  labels: readonly string[] | undefined,
  showLabelsFor: readonly string[] | undefined,
): readonly string[] | undefined {
  if (!labels) {
    return undefined;
  }
  if (!showLabelsFor) {
    return labels;
  }
  const allow = new Set(showLabelsFor);
  return labels.map((label) => (allow.has(label) ? label : ''));
}

/** Labeled discrete slider field with on-track ticks and optional bottom labels. */
export function DiscreteSliderField({
  id,
  label,
  value,
  onValueChange,
  stepCount,
  labels,
  showLabelsFor,
  formatValueReadout,
  ariaLabel,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  presentation = 'default',
}: DiscreteSliderFieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const isInvalid = invalid || Boolean(error) || undefined;
  const clampedIndex = clampSliderIndex(value, stepCount);
  const tickLabel = labels?.[clampedIndex] ?? String(clampedIndex);
  const valueReadout = formatValueReadout?.(tickLabel) ?? tickLabel;

  const trackLabels = useMemo(
    () => resolveTrackLabels(labels, showLabelsFor),
    [labels, showLabelsFor],
  );

  return (
    <LabeledField
      label={label}
      labelAccessory={<span className={sliderFieldReadoutClassName}>{valueReadout}</span>}
      info={info}
      infoLayout={infoLayout}
      description={description}
      error={error}
      invalid={isInvalid}
      srLabel={srLabel}
    >
      {(labelId) => (
        <MarkedSlider
          id={controlId}
          value={clampedIndex}
          onValueChange={onValueChange}
          count={stepCount}
          labels={trackLabels}
          ariaLabel={ariaLabel}
          ariaValueText={valueReadout}
          ariaLabelledBy={labelId}
          invalid={isInvalid}
          presentation={presentation}
        />
      )}
    </LabeledField>
  );
}
