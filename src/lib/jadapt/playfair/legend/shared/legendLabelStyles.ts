import type { CSSProperties } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

/** Tailwind classes for legend value labels — mukhda data step + playfair data family. */
export const LEGEND_VALUE_LABEL_CLASS = cn(
  typeClassName({ step: 'data', tabular: true }),
  'leading-none [font-family:var(--play-legend-label-family)]',
);

export const LEGEND_TITLE_CLASS = typeClassName({
  step: 'label',
  weight: 'medium',
});

/** Inline styles for SVG text in continuous legends. */
export const LEGEND_NUMERIC_LABEL_STYLE: CSSProperties = {
  fontFamily: 'var(--play-legend-label-family)',
  fontVariantNumeric: 'tabular-nums',
  fontSize: 'var(--play-legend-label-size)',
  lineHeight: 1,
};

export const DEFAULT_QUALITATIVE_SWATCH_CLASS =
  'h-[length:var(--play-legend-swatch-size)] w-[length:var(--play-legend-swatch-size)] shrink-0 rounded-full shadow-[inset_0_0_0_1px_var(--play-legend-swatch-border)]';
