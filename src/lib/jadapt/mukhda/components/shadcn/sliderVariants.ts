import { cva, type VariantProps } from 'class-variance-authority';

export type SliderVariant = NonNullable<VariantProps<typeof sliderTrackVariants>['variant']>;

/** Branded track border — shared with MarkedSlider decorative track shell. */
export const sliderBrandedTrackBorderClassName =
  'border border-[color-mix(in_oklab,var(--foreground)_15%,transparent)]';

export const sliderTrackVariants = cva(
  'relative grow select-none data-horizontal:w-full data-vertical:h-full data-vertical:w-1',
  {
    variants: {
      variant: {
        default: `overflow-hidden rounded-full bg-background data-horizontal:[height:var(--muk-slider-track-h)] ${sliderBrandedTrackBorderClassName}`,
        'shadcn-legacy': 'overflow-hidden rounded-full bg-muted data-horizontal:h-1',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export const sliderIndicatorVariants = cva(
  'select-none data-horizontal:h-full data-vertical:w-full',
  {
    variants: {
      variant: {
        default: 'bg-[color-mix(in_oklab,var(--foreground)_15%,transparent)]',
        'shadcn-legacy': 'bg-primary',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export const sliderThumbVariants = cva(
  'relative block shrink-0 cursor-pointer select-none disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'rounded-sm border-0 bg-muted-foreground shadow-none transition-none focus-visible:ring-1 focus-visible:ring-ring [width:var(--muk-slider-thumb-size)] [height:var(--muk-slider-thumb-size)]',
        'shadcn-legacy':
          'size-3 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
