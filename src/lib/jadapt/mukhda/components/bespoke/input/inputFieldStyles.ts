import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export const inputFieldClassName = `h-9 border-(--muk-field-border) bg-(--muk-field-surface-bg) hover:bg-(--muk-field-surface-hover-bg) dark:bg-(--muk-field-surface-bg) ${typeClassName({ step: 'micro' })}`;
