import { Children, Fragment, type ReactNode } from 'react';

import { TooltipProvider } from '@/lib/mukhda/components/shadcn/tooltip';

export type ControlPanelProps = {
  children: ReactNode;
};

function ControlPanelSeparator() {
  return (
    <div
      className="h-px w-full shrink-0 bg-(--muk-stage-control-panel-separator-bg)"
      role="separator"
      aria-orientation="horizontal"
    />
  );
}

/**
 * Vertical stack of stage control buttons with hairline separators.
 * Shrink-wraps to button width. Owns `TooltipProvider` for glance tips on
 * nested `ControlButton` / popover triggers (same role as `NavRail`).
 */
export function ControlPanel({ children }: ControlPanelProps) {
  const items = Children.toArray(children).filter(Boolean);

  return (
    <TooltipProvider>
      <div className="pointer-events-auto flex w-fit flex-col self-start bg-(--muk-stage-control-panel-bg)">
        {items.map((child, index) => (
          <Fragment key={index}>
            {child}
            {index < items.length - 1 ? <ControlPanelSeparator /> : null}
          </Fragment>
        ))}
      </div>
    </TooltipProvider>
  );
}
