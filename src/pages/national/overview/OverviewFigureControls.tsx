import type { ReactNode } from 'react';

import { ForegroundPanel } from '@/lib/mukhda/components/bespoke/foreground-panel/ForegroundPanel';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { OVERVIEW_FIGURE_CONTROLS_TITLE } from '@/pages/national/overview/overviewCopy';

type OverviewFigureControlsProps = {
  /** Assistive name for the control group, e.g. "Population display controls". */
  ariaLabel: string;
  children: ReactNode;
  /**
   * Visible panel title. Defaults to {@link OVERVIEW_FIGURE_CONTROLS_TITLE}.
   * Pass `null` to hide (e.g. a stacked secondary panel under one that
   * already shows the title).
   */
  title?: string | null;
  /**
   * Layout on the inset root. Default stacks fields with the small Overview
   * control gap. Pass `className` to override (e.g. Outcomes parameter groups
   * that need a larger gap between sections).
   */
  className?: string;
};

/**
 * Overview-only figure control chrome for a `NationalFigureMosaic` controls
 * tile. Bare `ForegroundPanel` — cell width follows StageMasonry, not a
 * full-bleed StagePanel strip. Same jotai atoms as drawer Cards.
 */
export function OverviewFigureControls({
  ariaLabel,
  children,
  title = OVERVIEW_FIGURE_CONTROLS_TITLE,
  className,
}: OverviewFigureControlsProps) {
  return (
    <ForegroundPanel aria-label={ariaLabel}>
      <div className={cn('flex flex-col gap-(--muk-size-space-sm)', className)}>
        {title != null ? (
          <SurfaceTitle level="secondary" as="h3" className="leading-none">
            {title}
          </SurfaceTitle>
        ) : null}
        {children}
      </div>
    </ForegroundPanel>
  );
}
