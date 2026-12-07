import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

type ChartSubplotProps = {
  /** Quiet in-figure label above the plot. Quieter than ChartSection’s title. */
  title?: string;
  children: ReactNode;
};

/**
 * One titled plot inside a chart figure. Compose under `ChartSubplotStack`
 * when several plots share a figure (and usually a value domain). Title sits
 * flush above the graphic — no title→plot gap.
 */
export function ChartSubplot({ title, children }: ChartSubplotProps) {
  const hasTitle = hasRenderableContent(title);

  return (
    <div className="flex min-h-0 min-w-0 flex-col">
      {hasTitle ? (
        <TypeText as="h4" step="label" weight="semibold">
          {title}
        </TypeText>
      ) : null}
      {children}
    </div>
  );
}
