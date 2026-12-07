import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export const selectTriggerFieldClassName = `w-full cursor-pointer border-(--muk-field-border) bg-(--muk-field-surface-bg) shadow-none hover:bg-(--muk-field-surface-hover-bg) aria-expanded:bg-(--muk-field-surface-hover-bg) dark:bg-(--muk-field-surface-bg) ${typeClassName({ step: 'micro' })}`;

/** Right padding keeps the check gutter, so option text does not run under the icon. */
export const selectItemFieldClassName = `min-h-8 cursor-pointer rounded-lg py-2 pl-3 pr-8 ${typeClassName({ step: 'micro' })}`;

export const selectOptionTextClassName =
  'flex min-w-0 flex-col gap-0.5 whitespace-normal text-left';

export const selectOptionLabelClassName = 'line-clamp-1';

/** Data type. Muted color replaces the step's foreground color. */
export const selectOptionDescriptionClassName = cn(
  typeClassName({ step: 'data' }),
  'line-clamp-2 font-normal text-muted-foreground',
);
