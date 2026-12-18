import { focusRingClassName } from '@/lib/mukhda/utils/focusRingClassName';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { readingProseBodyType } from '@/lib/mukhda/utils/typography/readingProseBodyType';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/**
 * Type density for a `row` link.
 * - `default` — dense UI (cards, toolbars): label / medium.
 * - `reading` — article / docs prose: `readingProseBodyType` (matches
 *   surrounding reading copy). Prefer this over ad-hoc size/weight classes.
 * Ignored when `flow` is `inline`: that link inherits the parent.
 */
export type TextLinkPresentation = 'default' | 'reading';

/**
 * Layout for `TextLink`.
 * - `row` — a flex row with a leading icon. A control that stands alone.
 * - `inline` — a word inside a sentence. Inherits size, weight, and colour.
 */
export type TextLinkFlow = 'row' | 'inline';

type TextLinkStyleOptions = {
  presentation?: TextLinkPresentation;
  flow?: TextLinkFlow;
  /** Draws a line under an inline link. Rows ignore it. */
  underline?: boolean;
  className?: string;
};

const textLinkRowClassName = cn(
  'flex cursor-pointer items-center gap-[0.2em] text-(--muk-text-link-fg) transition-colors hover:text-(--muk-text-link-hover-fg) disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-(--muk-text-link-fg)',
  focusRingClassName,
);

const textLinkInlineClassName = cn(
  'cursor-pointer whitespace-nowrap transition-colors hover:text-(--muk-text-link-hover-fg) disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-50',
  focusRingClassName,
);

/**
 * Root classes for a text link.
 * `presentation` sets the type step for `flow="row"` and is ignored for
 * `flow="inline"`, which inherits the surrounding text. An inline link does
 * not wrap, so its icon stays on the same line as the label.
 * `className` merges last via `twMerge`.
 */
export function textLinkClassName({
  presentation = 'default',
  flow = 'row',
  underline = false,
  className,
}: TextLinkStyleOptions = {}): string {
  if (flow === 'inline') {
    return cn(textLinkInlineClassName, underline && 'underline underline-offset-4', className);
  }

  const type =
    presentation === 'reading'
      ? typeClassName(readingProseBodyType)
      : typeClassName({ step: 'label' });

  return cn(type, textLinkRowClassName, className);
}

/**
 * Mark size. Reading rows use `size-4` to sit with comfortable prose.
 * An inline mark uses the default size and aligns to the text, so a flex
 * icon does not lift the words off the sentence baseline.
 * A row uses the same `0.2em` gap, so the icon sits with the label at every
 * type size. An inline mark uses that gap as margin. `presentation` is
 * ignored for `flow="inline"`.
 */
export function textLinkIconClassName({
  presentation = 'default',
  flow = 'row',
  className,
}: TextLinkStyleOptions = {}): string {
  if (flow === 'inline') {
    return cn('mr-[0.2em] inline size-3.5 align-[-0.125em]', className);
  }

  return cn(presentation === 'reading' ? 'size-4' : 'size-3.5', 'shrink-0', className);
}
