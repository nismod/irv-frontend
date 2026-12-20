/**
 * Spacing for a reading page, shared by docs articles and app screens.
 * The display title meets the body at the middle step. Inside the stack, a
 * small step sits between a heading, its paragraph, and the next block. A
 * larger step sits only above the next section heading. An action row adds
 * its own top margin, so it does not sit in that small step.
 *
 * Headings and paragraphs must be direct children of the stack. A wrapper
 * `div` around a section hides the heading from the `h2` and `h3` rules.
 */

/** Gap between the display title and the reading stack. */
export const siteReadingTitleGapClassName = 'gap-(--muk-size-space-md)';

/**
 * Column under the display title.
 * Direct `h2` children take the larger step above them, except the first.
 * Direct `h3` children take the small step above them.
 */
export const siteReadingStackClassName =
  'flex w-full flex-col gap-(--muk-size-space-sm) [&>h2]:pt-(--muk-size-space-lg) [&>h2:first-child]:pt-0 [&>h3]:pt-(--muk-size-space-sm)';

/**
 * Keeps a jumped heading clear of the sticky site header.
 * Clearance is one middle step below `--muk-header-height`.
 */
export const siteReadingHeadingScrollClassName =
  'scroll-mt-[calc(var(--muk-header-height)+var(--muk-size-space-md))]';

/**
 * Extra air above an action row that is a direct child of the stack.
 * A top margin, so a filled button does not grow. It adds the base step
 * on top of the stack's small gap.
 */
export const siteReadingActionsClassName = 'mt-(--muk-size-space-base)';
