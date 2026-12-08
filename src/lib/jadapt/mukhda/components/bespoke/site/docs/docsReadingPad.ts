import {
  sitePageContentBottomPadClassName,
  sitePageContentPadXClassName,
  sitePageContentTopPadClassName,
  siteReadingMaxWidthClassName,
} from '@/lib/mukhda/components/bespoke/site/siteReadingPad';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Docs reading-column chrome on top of the shared site reading pad helpers
 * (`siteReadingPad.ts`).
 */

/** Docs reading measure — same value as {@link siteReadingMaxWidthClassName}. */
export const docsProseMaxWidthClassName = siteReadingMaxWidthClassName;

/**
 * On-this-page column width (`300px`). Keep the bare `300px` in
 * `docsReadingRowClassName` in sync — Tailwind needs full class strings.
 */
export const docsOutlineWidthClassName = 'w-[300px]';

/**
 * Pixels below the sticky site header for the OTP reading line and heading
 * `scroll-margin` (`--muk-size-space-md` = 1.5rem). Keep in sync with
 * `siteReadingHeadingScrollClassName` in `siteReadingStack.ts`.
 */
export const DOCS_READING_LINE_BELOW_HEADER_PX = 24;

/** Docs reading top pad — same value as {@link sitePageContentTopPadClassName}. */
export const docsReadingTopPadClassName = sitePageContentTopPadClassName;

/** Stepped reading-column padding from shared site page-content pads. */
export const docsProsePadClassName = cn(
  sitePageContentPadXClassName,
  sitePageContentTopPadClassName,
  sitePageContentBottomPadClassName,
);

/**
 * Reading row beside the catalogue rail. Below xl: one column. At xl: always
 * `main 1fr` + fixed OTP track (`300px` = `docsOutlineWidthClassName`) so every
 * docs page shares the same measure. Do not gate with `:has(nav)` — breadcrumbs
 * are also `nav`.
 */
export const docsReadingRowClassName =
  'grid min-w-0 flex-1 grid-cols-1 items-start pr-4 xl:grid-cols-[minmax(0,1fr)_300px] xl:pr-6';
