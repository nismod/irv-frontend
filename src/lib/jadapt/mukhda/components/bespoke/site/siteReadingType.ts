import type { SurfaceTitleLevel } from '@/lib/mukhda/utils/typography/surfaceTitleClassName';
import type { TypeClassNameOptions } from '@/lib/mukhda/utils/typography/typeScale';

/**
 * Site **reading surface** typography — docs article body, docs section-hub
 * intros, docs page lists (`DocsPageList`), Process stage lede/facts, and
 * future home/about prose. Aliases existing muk type steps; does not bump
 * global `--muk-size-type-body`. Site chrome uses `siteChromeType`. Dense UI
 * / tables keep `body` / `meta` / default label; reading links use
 * `TextLink` `presentation="reading"` (not the dense default). Spread into
 * `TypeText` or pass `siteProseH2SurfaceLevel` to `SurfaceTitle`.
 */

/**
 * Comfortable prose body (~1rem via label-comfortable).
 * `weight: "normal"` overrides label’s default medium so copy reads as body,
 * not UI chrome.
 */
export const siteProseBodyType = {
  step: 'label',
  presentation: 'comfortable',
  weight: 'normal',
} as const satisfies TypeClassNameOptions;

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
