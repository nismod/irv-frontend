import type { SplitPanelPlacement } from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';
import { useIsMobile } from '@/lib/mukhda/hooks/shadcn/use-mobile';

export type StageViewportChrome = {
  /** Edge the opaque pane uses this viewport. */
  placement: SplitPanelPlacement;
  /** Sidebar is a sheet; the map has no left inset. */
  sheet: boolean;
};

/**
 * Narrow viewports force the bottom pane and a sheet inset.
 * Session placement is not written.
 */
export function stageViewportChrome(
  mobile: boolean,
  storedPlacement: SplitPanelPlacement,
): StageViewportChrome {
  if (mobile) {
    return { placement: 'bottom', sheet: true };
  }
  return { placement: storedPlacement, sheet: false };
}

/** Viewport chrome from `useIsMobile` and the stored pane edge. */
export function useStageViewportChrome(storedPlacement: SplitPanelPlacement): StageViewportChrome {
  return stageViewportChrome(useIsMobile(), storedPlacement);
}
