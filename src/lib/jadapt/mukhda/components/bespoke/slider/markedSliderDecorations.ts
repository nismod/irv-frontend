import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export const markedSliderTickClassName =
  'pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color-mix(in_oklab,var(--foreground)_25%,transparent)] [width:var(--muk-slider-tick-size)] [height:var(--muk-slider-tick-size)]';

export const markedSliderLabelClassName = `absolute top-1/2 whitespace-nowrap ${typeClassName({ step: 'data', tabular: true })}`;
