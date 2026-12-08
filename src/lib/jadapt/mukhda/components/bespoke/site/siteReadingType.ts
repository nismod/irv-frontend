import type { SurfaceTitleLevel } from '@/lib/mukhda/utils/typography/surfaceTitleClassName';
import type { TypeClassNameOptions } from '@/lib/mukhda/utils/typography/typeScale';

/**
 * Site **reading surface** typography — docs article body, section-hub intros,
 * page lists, and other reading pages. Aliases existing muk type steps; does
 * not bump global `--muk-size-type-body`. Site chrome uses `siteChromeType`.
 * Dense UI / tables keep `body` / `meta` / default label; reading links use
 * `TextLink` `presentation="reading"`. Spread into `TypeText` or pass
 * `siteProseH2SurfaceLevel` to `SurfaceTitle`.
 */

/** Comfortable prose body — same recipe as `readingProseBodyType`. */
export { readingProseBodyType as siteProseBodyType } from '@/lib/mukhda/utils/typography/readingProseBodyType';

/** Emphasized inline prose at the same reading size. */
export const siteProseStrongType = {
  step: 'label',
  presentation: 'comfortable',
  weight: 'semibold',
} as const satisfies TypeClassNameOptions;

/** In-article subsection heading (`###`). */
export const siteProseH3Type = {
  step: 'secondary',
  weight: 'semibold',
} as const satisfies TypeClassNameOptions;

/**
 * In-article section title (`##`) — `SurfaceTitle` `primary` (~1.25rem) so
 * sections sit clearly above 1rem reading body.
 */
export const siteProseH2SurfaceLevel = 'primary' as const satisfies SurfaceTitleLevel;
