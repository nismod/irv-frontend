import { createContext, useContext } from 'react';

export type StageSheetContextValue = {
  /** Viewport is below the stage mobile breakpoint. */
  mobile: boolean;
  open: boolean;
  toggle: () => void;
};

/** Sheet chrome for `SidebarToggle`. Null outside `StageDashboard`. */
export const StageSheetContext = createContext<StageSheetContextValue | null>(null);

/** Sheet chrome from StageDashboard. Null outside that tree. */
export function useStageSheet() {
  return useContext(StageSheetContext);
}
