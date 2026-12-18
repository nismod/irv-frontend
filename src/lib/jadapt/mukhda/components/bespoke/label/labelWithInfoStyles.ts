/** Vertically centers the info trigger with the label text (edge rows). */
export const labelWithInfoIconRowClassName = 'flex shrink-0 items-center';

/** Full-width edge row — typography inherits from parent (FieldLabel, FieldLegend, …). */
export const labelWithInfoEdgeRowClassName = 'grid w-full items-center gap-x-1.5 leading-snug';

/** Inline hug row — tip vertically centred with the label line box. */
export const labelWithInfoInlineRowClassName =
  'inline-flex w-fit max-w-full items-center gap-x-0 leading-snug';

/**
 * Default inline tip trigger (`infoIconAlign="center"`).
 * Matches edge: hug-row `items-center`, no translate. Margin uses the same
 * `0.35em` breath as iconWithTextStyles. Use for field labels, DescriptionList
 * tips, and surface/label titles where a 2px nudge reads as “low”.
 */
export const labelWithInfoInlineIconClassName = 'ml-[0.35em] shrink-0';

/**
 * Optical inline tip (`infoIconAlign="optical"`).
 * Fixed tip hit-box vs meta/small type: 2px down matches the Lucide glyph
 * to the x-height. Prefer for playfair meta (e.g. StatCell); not for body
 * labels or DescriptionList tips (those use `center`).
 */
export const labelWithInfoInlineIconOpticalClassName = 'ml-[0.35em] shrink-0 translate-y-[2px]';
