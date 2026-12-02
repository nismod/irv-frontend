/**
 * Horizontal inset shared by the sticky site header and footer **inner** row.
 * Grows by breakpoint. Kept as Tailwind steps so flush chrome stays
 * pixel-stable (do not replace with untested CSS-variable padding).
 */
export const siteChromePadXClassName = 'px-6 md:px-8 xl:px-12';

/**
 * Centered chrome content row. Uses `--muk-chrome-max-width` (default `none` =
 * full width / flush). Pair with {@link siteChromePadXClassName} on the same
 * element. Outer header/footer bands stay full-bleed for background/border.
 */
export const siteChromeInnerClassName = 'mx-auto w-full max-w-(--muk-chrome-max-width)';
