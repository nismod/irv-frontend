// mukhda-policy: branded default variant; cursor-pointer on Slider thumb;
// cursor-not-allowed when disabled.

import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import type { CSSProperties } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import {
  sliderIndicatorVariants,
  sliderThumbVariants,
  sliderTrackVariants,
  type SliderVariant,
} from './sliderVariants';

export {
  sliderBrandedTrackBorderClassName,
  sliderIndicatorVariants,
  sliderThumbVariants,
  sliderTrackVariants,
  type SliderVariant,
} from './sliderVariants';

type SliderProps = SliderPrimitive.Root.Props & {
  variant?: SliderVariant;
};

/**
 * Range slider control.
 * Mukhda: `default` uses branded track/fill/thumb; `stock` uses upstream catalogue
 * styling. Thumb uses cursor-pointer, and cursor-not-allowed when disabled.
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  variant = 'default',
  style,
  ...props
}: SliderProps) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max];

  const brandedStyle =
    variant === 'default'
      ? ({
          '--muk-slider-track-h': 'var(--muk-size-slider-track-height)',
          '--muk-slider-thumb-size': 'var(--muk-size-slider-thumb)',
        } as CSSProperties)
      : undefined;

  return (
    <SliderPrimitive.Root
      className={cn('data-horizontal:w-full data-vertical:h-full', className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      style={{ ...brandedStyle, ...style }}
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={sliderTrackVariants({ variant })}
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className={sliderIndicatorVariants({ variant })}
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className={sliderThumbVariants({ variant })}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
