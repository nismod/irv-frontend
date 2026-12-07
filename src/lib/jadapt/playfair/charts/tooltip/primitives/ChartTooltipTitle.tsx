import type { ReactNode } from 'react';

import { CursorTooltipTitle } from '@/lib/mukhda/components/bespoke/tooltip/cursor/CursorTooltipTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { formatRankSuffix } from '@/lib/playfair/charts/tooltip/presets/formatRankSuffix';

type ChartTooltipTitleProps = {
  children: ReactNode;
  /** Optional muted `(#n)` after the place / category name (ranking hovers). */
  rank?: number;
};

/**
 * Chart hover place / category title — same `SurfaceTitle` secondary as map
 * hover and chart panel titles. Optional `rank` appends a muted `(#n)`.
 */
export function ChartTooltipTitle({ children, rank }: ChartTooltipTitleProps) {
  const rankSuffix = formatRankSuffix(rank);
  return (
    <CursorTooltipTitle>
      {children}
      {rankSuffix != null ? (
        <TypeText as="span" step="secondary" emphasis="muted" weight="normal">
          {rankSuffix}
        </TypeText>
      ) : null}
    </CursorTooltipTitle>
  );
}
