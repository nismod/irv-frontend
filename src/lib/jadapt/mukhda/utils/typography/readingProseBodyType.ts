import type { TypeClassNameOptions } from '@/lib/mukhda/utils/typography/typeScale';

/**
 * Comfortable prose body (~1rem via label-comfortable).
 * `weight: "normal"` overrides label’s default medium so copy reads as body,
 * not dense UI chrome. Used by `TextLink` `presentation="reading"`.
 */
export const readingProseBodyType = {
  step: 'label',
  presentation: 'comfortable',
  weight: 'normal',
} as const satisfies TypeClassNameOptions;
