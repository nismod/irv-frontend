import { useId, type CSSProperties, type ReactNode } from 'react';

import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { LabeledField } from '@/lib/mukhda/components/bespoke/field/LabeledField';
import { Slider } from '@/lib/mukhda/components/shadcn/slider';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { resolveContinuousPositionPercent, resolveStepLeftPercent } from './markedSliderLayout';
import { normalizeSliderChangeValue } from './normalizeSliderChange';
import {
  markedSliderLabelClassName,
  markedSliderLabelRowClassName,
  sliderFieldClassName,
  sliderFieldReadoutClassName,
  type SliderFieldPresentation,
} from './sliderFieldStyles';

export type { SliderFieldPresentation };

/** Decorative landmark under a continuous track (not the value model). */
export type ContinuousSliderMark = {
  value: number;
  label: string;
};

type ContinuousSliderFieldProps = FieldInfoProps & {
  id?: string;
  label?: ReactNode;
  /** Current value in `[min, max]`. */
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /**
   * Sparse landmark labels under the track. Decorative only — thumb stays
   * continuous. Marks outside `[min, max]` are skipped.
   */
  marks?: readonly ContinuousSliderMark[];
  /** Header readout. Defaults to `String(value)`. */
  formatValueReadout?: (value: number) => string;
  ariaLabel: string;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  /**
   * Landmark-label density under the track.
   * Default is the dashboard `data` step. `reading` uses `label`.
   * The header readout stays on the `label` step.
   */
  presentation?: SliderFieldPresentation;
};

/**
 * Labeled continuous slider field with a numeric header readout.
 * Counterpart to {@link DiscreteSliderField} (ticks / step indices). Optional
 * {@link ContinuousSliderMark} landmarks orient the scale without snapping.
 */
export function ContinuousSliderField({
  id,
  label,
  value,
  onValueChange,
  min = 0,
  max = 1,
  step = 0.01,
  marks,
  formatValueReadout,
  ariaLabel,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  disabled,
  presentation = 'default',
}: ContinuousSliderFieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const isInvalid = invalid || Boolean(error) || undefined;
  const clamped = Math.min(max, Math.max(min, value));
  const valueReadout = formatValueReadout?.(clamped) ?? String(clamped);

  const visibleMarks = marks?.filter((mark) => mark.value >= min && mark.value <= max) ?? [];
  const showMarks = visibleMarks.length > 0;
  const activeTolerance = step / 2;

  const markEdgeStyle = {
    '--muk-slider-thumb-size': 'var(--muk-size-slider-thumb)',
    '--muk-slider-edge-inset': 'calc(var(--muk-slider-thumb-size) / 2)',
  } as CSSProperties;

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
        <div className="w-full" style={showMarks ? markEdgeStyle : undefined}>
          <Slider
            id={controlId}
            className={sliderFieldClassName}
            value={[clamped]}
            onValueChange={(next) => {
              const thumb = normalizeSliderChangeValue(next);
              if (thumb != null) onValueChange(thumb);
            }}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            aria-label={ariaLabel}
            aria-labelledby={labelId}
            aria-valuetext={valueReadout}
          />
          {showMarks ? (
            <div className={markedSliderLabelRowClassName(presentation)} aria-hidden>
              {visibleMarks.map((mark) => {
                const position = resolveContinuousPositionPercent(mark.value, min, max);
                const isActive = Math.abs(clamped - mark.value) <= activeTolerance;
                return (
                  <span
                    key={`${mark.value}-${mark.label}`}
                    className={cn(
                      markedSliderLabelClassName(presentation),
                      isActive ? 'text-foreground' : 'text-muted-foreground',
                    )}
                    style={{
                      left: resolveStepLeftPercent(position),
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    {mark.label}
                  </span>
                );
              })}
            </div>
          ) : null}
        </div>
      )}
    </LabeledField>
  );
}
