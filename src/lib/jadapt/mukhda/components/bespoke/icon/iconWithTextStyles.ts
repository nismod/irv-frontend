import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Vertical align for an icon beside text.
 * - `center` — short single-line captions (field errors, status notes, info
 *   tips beside labels). Default.
 * - `baseline` — sentence-like rows where a triangle or mark should sit on
 *   the first-line baseline (plain alert warnings).
 */
export type IconWithTextAlign = 'center' | 'baseline';

/**
 * Gap between an attention icon and its label.
 * Wider than TextLink’s `0.2em` (dense control mark in a word); attention
 * icons need a little more breath. Scales with the row’s type size.
 */
export const ICON_WITH_TEXT_GAP_CLASS = 'gap-x-[0.35em]';

/**
 * Icon + text row. Gap uses `em` so it tracks the row’s type step.
 * Prefer this over fixed space tokens when the glyph and copy share one
 * type size. Buttons / nav keep fixed `size-*` chrome instead.
 */
export function iconWithTextRowClassName(
  align: IconWithTextAlign = 'center',
  className?: string,
): string {
  return cn(
    'inline-flex min-w-0 max-w-full',
    align === 'baseline' ? 'items-baseline' : 'items-center',
    ICON_WITH_TEXT_GAP_CLASS,
    className,
  );
}

/**
 * Glyph sized to the row’s font (`1em`). Pair with
 * {@link iconWithTextRowClassName}.
 */
export const iconWithTextGlyphClassName = 'size-[1em] shrink-0';
