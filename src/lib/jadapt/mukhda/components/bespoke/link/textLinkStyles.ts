import { focusRingClassName } from '@/lib/mukhda/utils/focusRingClassName';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { readingProseBodyType } from '@/lib/mukhda/utils/typography/readingProseBodyType';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/**
 * Type density for `TextLink`.
 * - `default` — dense UI (cards, toolbars): label / medium.
 * - `reading` — article / docs prose: `readingProseBodyType` (matches
 *   surrounding reading copy). Prefer this over ad-hoc size/weight classes.
 */
export type TextLinkPresentation = 'default' | 'reading';

const textLinkChromeClassName = cn(
  'flex cursor-pointer items-center gap-1.5 text-(--muk-text-link-fg) transition-colors hover:text-(--muk-text-link-hover-fg) disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-(--muk-text-link-fg)',
  focusRingClassName,
);

/**
 * Root classes for a text link. Link colour replaces the type step’s
 * foreground; `className` merges last via `twMerge`.
 */
export function textLinkClassName(
  presentation: TextLinkPresentation = 'default',
  className?: string,
): string {
  const type =
    presentation === 'reading'
      ? typeClassName(readingProseBodyType)
      : typeClassName({ step: 'label' });

  return cn(type, textLinkChromeClassName, className);
}

/**
 * Leading mark size. Reading uses `size-4` to sit with comfortable prose
 * (same as the former DocsPageList hand-roll).
 */
export function textLinkIconClassName(
  presentation: TextLinkPresentation = 'default',
  className?: string,
): string {
  return cn(presentation === 'reading' ? 'size-4' : 'size-3.5', 'shrink-0', className);
}
