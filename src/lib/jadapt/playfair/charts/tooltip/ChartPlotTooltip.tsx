import { useEffect, type ReactNode } from 'react';

import { cursorTooltipViewportBounds } from '@/lib/mukhda/components/bespoke/tooltip/cursor/cursorTooltipViewportBounds';
import { PortaledCursorTooltip } from '@/lib/mukhda/components/bespoke/tooltip/cursor/PortaledCursorTooltip';

type ChartPlotTooltipProps = {
  /** Plot-local anchor; null hides the card. Same space as SVG `localPoint`. */
  position: { left: number; top: number } | null;
  /**
   * Clears chart hover (anchor, datum, highlight). Called on capture scroll —
   * `pointerout` often does not fire when a ScrollArea moves under a stationary
   * cursor, which would otherwise leave a stale portaled card.
   */
  onDismiss: () => void;
  children?: ReactNode;
};

/** Prefer slightly above and left of the plot pointer; flip only on clip. */
const CHART_TOOLTIP_OFFSET = { x: 12, y: 8 } as const;

/**
 * Sole playfair hover-card host for band, continuous, and year-series charts.
 *
 * Thin policy wrapper over mukhda `PortaledCursorTooltip`: body portal, visual
 * viewport flip bounds, prefer-above and prefer-left (sticky until that side
 * clips harder than the opposite — same collision model on both axes). Map
 * hover uses the same portal host and viewport frame with default below/right
 * prefs.
 *
 * Dismisses on scroll (capture) so opaque-pane scrolling cannot leave a stale
 * card following the plot; callers mount this only while hover is active and
 * pass their `clearHover` as `onDismiss`.
 */
export function ChartPlotTooltip({ position, onDismiss, children }: ChartPlotTooltipProps) {
  useEffect(() => {
    const dismiss = () => {
      onDismiss();
    };
    // Capture + passive: ScrollArea / nested scrollers bubble to window; do not
    // block scrolling. Map portal remapping stays separate — this is chart UX.
    window.addEventListener('scroll', dismiss, { capture: true, passive: true });
    return () => {
      window.removeEventListener('scroll', dismiss, true);
    };
  }, [onDismiss]);

  return (
    <PortaledCursorTooltip
      position={position}
      getClientBounds={cursorTooltipViewportBounds}
      offset={CHART_TOOLTIP_OFFSET}
      verticalPreference="above"
      horizontalPreference="left"
    >
      {children}
    </PortaledCursorTooltip>
  );
}
