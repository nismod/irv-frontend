import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export const sliderFieldClassName = 'w-full cursor-pointer py-0';

export const sliderFieldReadoutClassName = typeClassName({
  step: 'data',
  emphasis: 'muted',
  tabular: true,
});
