/**
 * Site reading / page-content measure and pad shared by docs and other
 * reading surfaces under the nav.
 *
 * Docs catalogue chrome (outline width, reading-row grid) and docs-named
 * re-exports live in `docs/docsReadingPad.ts`.
 */

/**
 * Comfortable reading measure (~800px). House body is 0.875rem; this width
 * keeps line length readable without a surface-only type bump.
 */
export const siteReadingMaxWidthClassName = 'max-w-[800px]';

/**
 * Stepped horizontal pad for reading columns (docs prose and similar pages).
 */
export const sitePageContentPadXClassName = 'px-4 md:px-6 xl:px-8';

/**
 * Stepped top pad under the sticky site header so trail/breadcrumbs and the
 * title stack start on one rhythm (`DocsProse` / `DocsOutline` and similar).
 */
export const sitePageContentTopPadClassName = 'pt-6 md:pt-8 xl:pt-12';

/**
 * Bottom clearance before the site footer (room for DocsPager on articles).
 */
export const sitePageContentBottomPadClassName = 'pb-16';
