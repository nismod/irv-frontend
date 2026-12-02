/** Semantic step on the mukhda type scale. */
export type TypeStep =
  'display' | 'primary' | 'secondary' | 'label' | 'body' | 'meta' | 'micro' | 'data';

/** Foreground emphasis — default or subdued copy. */
export type TypeEmphasis = 'default' | 'muted';

/** Font weight override. Omit for step default. */
export type TypeWeight = 'normal' | 'medium' | 'semibold';

/** Label/micro presentation — eyebrow caps or comfortable mobile nav size. */
export type TypePresentation = 'default' | 'eyebrow' | 'comfortable';

/** Signed or status color for data copy. */
export type TypeTone = 'positive' | 'negative' | 'neutral';

export type TypeClassNameOptions = {
  step: TypeStep;
  emphasis?: TypeEmphasis;
  weight?: TypeWeight;
  tabular?: boolean;
  underline?: boolean;
  presentation?: TypePresentation;
  /** Replaces emphasis foreground. */
  tone?: TypeTone;
};
