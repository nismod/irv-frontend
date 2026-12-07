/** Vertically centers the info trigger with the label text (edge rows). */
export const labelWithInfoIconRowClassName = 'flex shrink-0 items-center';

/** Full-width edge row — typography inherits from parent (FieldLabel, FieldLegend, …). */
export const labelWithInfoEdgeRowClassName = 'grid w-full items-center gap-x-1.5 leading-snug';

/** Inline hug row — tip vertically centred with the label line box. */
export const labelWithInfoInlineRowClassName =
  'inline-flex w-fit max-w-full items-center gap-x-0 leading-snug';

/**
 * Default inline tip trigger (`infoIconAlign="center"`).
 * Matches edge: hug-row `items-center`, no translate. Use for field labels
 * and surface/label titles where a 2px nudge reads as “low”.
 */
export const labelWithInfoInlineIconClassName = 'ml-1.5 shrink-0';

/**
 * Optical inline tip (`infoIconAlign="optical"`).
 * Fixed tip hit-box vs meta/small type: 2px down matches the Lucide glyph
 * to the x-height. Prefer for dense meta labels (e.g. StatCell); not for fields.
 */
export const labelWithInfoInlineIconOpticalClassName = 'ml-1.5 shrink-0 translate-y-[2px]';
