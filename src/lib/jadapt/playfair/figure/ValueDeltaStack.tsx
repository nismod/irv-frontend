import type { ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type ValueDeltaStackProps = {
  value: ReactNode;
  /** Secondary line under the value. Omit when unused. */
  delta?: ReactNode;
  className?: string;
};

/**
 * Value over optional delta in a numeric cell. Does not format numbers.
 */
export function ValueDeltaStack({ value, delta, className }: ValueDeltaStackProps) {
  const showValue = hasRenderableContent(value);
  const showDelta = hasRenderableContent(delta);

  if (!showValue && !showDelta) {
    return null;
  }

  return (
    <div
      className={cn('flex flex-col items-end leading-tight', className)}
      style={{ gap: 'var(--play-stat-value-delta-gap)' }}
    >
      {showValue ? value : null}
      {showDelta ? delta : null}
    </div>
  );
}
