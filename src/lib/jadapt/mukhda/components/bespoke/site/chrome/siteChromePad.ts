/**
 * Horizontal inset shared by the sticky site header and footer **inner** row.
 * IRV house inset is 32px on every breakpoint, matching the home heading band
 * and the page footer.
 */
export const siteChromePadXClassName = 'px-8';

/**
 * Centered chrome content row. Uses `--muk-chrome-max-width` (default `none` =
 * full width / flush). Pair with {@link siteChromePadXClassName} on the same
 * element. Outer header/footer bands stay full-bleed for background/border.
 */
export const siteChromeInnerClassName = 'mx-auto w-full max-w-(--muk-chrome-max-width)';
