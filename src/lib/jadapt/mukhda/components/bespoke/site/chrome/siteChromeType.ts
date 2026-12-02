import type { TypeClassNameOptions } from '@/lib/mukhda/utils/typography/typeScale';

/**
 * Site **chrome** typography (footer, docs pager, trail, mobile docs strip).
 * Dense UI steps — not reading prose (`siteReadingType`). Spread into
 * `typeClassName` or `TypeText`. Text-link hover is
 * {@link siteChromeTextLinkClassName}; pager destinations brighten with
 * their marks via `group-hover`.
 */

/** Column / role labels (footer headings, pager “Previous” / “Next”, OTP title). */
export const siteChromeLabelType = {
  step: 'label',
} as const satisfies TypeClassNameOptions;

/** Quiet chrome labels (breadcrumb trail, mobile docs strip). */
export const siteChromeMutedLabelType = {
  step: 'label',
  emphasis: 'muted',
} as const satisfies TypeClassNameOptions;

/**
 * Muted chrome links and supporting lines (footer links, brand, legal;
 * pager destination titles).
 */
export const siteChromeLinkType = {
  step: 'body',
  emphasis: 'muted',
} as const satisfies TypeClassNameOptions;
