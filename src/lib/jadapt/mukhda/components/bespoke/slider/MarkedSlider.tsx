import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import type { CSSProperties } from 'react';

import {
  sliderBrandedTrackBorderClassName,
  sliderIndicatorVariants,
  sliderThumbVariants,
} from '@/lib/mukhda/components/shadcn/sliderVariants';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { markedSliderTickClassName } from './markedSliderDecorations';
import {
  clampSliderIndex,
  resolveMarkedSliderFillWidth,
  resolveStepLeftPercent,
  resolveStepPositionPercent,
} from './markedSliderLayout';
import { normalizeSliderChangeValue } from './normalizeSliderChange';
import {
  markedSliderLabelClassName,
  markedSliderLabelRowClassName,
  type SliderFieldPresentation,
} from './sliderFieldStyles';

type MarkedSliderProps = {
  id?: string;
  /** Controlled slider value as an index in `[0, count - 1]`. */
  value: number;
  onValueChange: (value: number) => void;
  /** Number of discrete steps (tick/label positions). */
  count: number;
  /** Optional bottom labels (length must equal count when provided). */
  labels?: readonly string[];
  ariaLabel: string;
  ariaLabelledBy?: string;
  /** Announced value when it is not the step index. */
  ariaValueText?: string;
  invalid?: boolean;
  size?: 'default' | 'compact';
  /**
   * Track-label density under the slider.
   * `default` is the dashboard `data` step. `reading` uses `label`.
   */
  presentation?: SliderFieldPresentation;
};

/** Discrete slider with on-track tick marks and optional position-aligned bottom labels. */
export function MarkedSlider({
  id,
  value,
  onValueChange,
  count,
  labels,
  ariaLabel,
  ariaLabelledBy,
  ariaValueText,
  invalid,
  size = 'default',
  presentation = 'default',
}: MarkedSliderProps) {
  const safeCount = Math.max(count, 1);
  const maxIndex = Math.max(safeCount - 1, 0);
  const compact = size === 'compact';
  const safeValue = clampSliderIndex(value, safeCount);

  const thumbSize = compact
    ? 'var(--muk-size-slider-thumb-compact)'
    : 'var(--muk-size-slider-thumb)';
  const trackHeight = compact
    ? 'var(--muk-size-slider-track-height-compact)'
    : 'var(--muk-size-slider-track-height)';

  const showLabels = Boolean(labels && labels.length === safeCount);
  const fillWidth = resolveMarkedSliderFillWidth(safeValue, maxIndex);
  const brandedFillClassName = sliderIndicatorVariants({ variant: 'default' });
  const brandedThumbClassName = sliderThumbVariants({ variant: 'default' });

  return (
    <div
      className="w-full"
      style={
        {
          '--muk-slider-thumb-size': thumbSize,
          '--muk-slider-edge-inset': `calc(${thumbSize} / 2)`,
          '--muk-slider-track-h': trackHeight,
          '--muk-slider-tick-size': 'var(--muk-size-slider-tick)',
        } as CSSProperties
      }
    >
      <SliderPrimitive.Root
        id={id}
        value={safeValue}
        min={0}
        max={maxIndex}
        step={1}
        thumbAlignment="edge"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-invalid={invalid || undefined}
        onValueChange={(next) => {
          const nextIndex = normalizeSliderChangeValue(next);
          if (nextIndex !== undefined) {
            onValueChange(clampSliderIndex(nextIndex, safeCount));
          }
        }}
        className={cn(
          'relative flex w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
          compact ? 'min-h-3' : 'min-h-4',
        )}
      >
        <SliderPrimitive.Control
          className={cn(
            'relative flex w-full touch-none items-center select-none',
            compact ? 'min-h-3' : 'min-h-4',
          )}
        >
          <SliderPrimitive.Track
            data-slot="slider-track"
            className="relative z-0 [height:var(--muk-slider-track-h)] grow overflow-hidden"
          >
            <div
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-0 rounded-full bg-background',
                sliderBrandedTrackBorderClassName,
              )}
            />
            <div
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-y-0 left-0 z-[1] rounded-l-full',
                brandedFillClassName,
                safeValue === maxIndex && 'rounded-r-full',
              )}
              style={{ width: fillWidth }}
            />
          </SliderPrimitive.Track>

          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            aria-valuetext={ariaValueText}
            className={cn(brandedThumbClassName, 'relative z-30')}
          />

          {safeCount > 1
            ? Array.from({ length: safeCount }, (_, index) => {
                if (index === safeValue) {
                  return null;
                }

                const position = resolveStepPositionPercent(index, maxIndex);
                return (
                  <span
                    key={index}
                    aria-hidden
                    className={markedSliderTickClassName}
                    style={{
                      left: resolveStepLeftPercent(position),
                    }}
                  />
                );
              })
            : null}
        </SliderPrimitive.Control>
      </SliderPrimitive.Root>

      {showLabels ? (
        <div className={markedSliderLabelRowClassName(presentation)}>
          {labels!.map((label, index) => {
            if (!label) {
              return null;
            }

            const position = resolveStepPositionPercent(index, maxIndex);

            return (
              <span
                key={`${index}-${label}`}
                className={cn(
                  markedSliderLabelClassName(presentation),
                  index === safeValue ? 'text-foreground' : 'text-muted-foreground',
                )}
                style={{
                  left: resolveStepLeftPercent(position),
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {label}
              </span>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
