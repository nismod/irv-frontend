import { atom, useAtom } from 'jotai';
import { useCallback } from 'react';

import {
  DEFAULT_OPAQUE_HEIGHT_PX,
  DEFAULT_OPAQUE_WIDTH_PX,
  type SplitPanelPlacement,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/split-panel/splitPanelDefaults';
import type { PaweheStore } from '@/lib/pawehe/session/paweheStore';
import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';

type OpaquePaneChromeState = {
  open: boolean;
  placement: SplitPanelPlacement;
  widthPx: number;
  heightPx: number;
};

const DEFAULT_OPAQUE_PANE_CHROME: OpaquePaneChromeState = {
  open: true,
  placement: 'right',
  widthPx: DEFAULT_OPAQUE_WIDTH_PX,
  heightPx: DEFAULT_OPAQUE_HEIGHT_PX,
};

/** Opaque-pane chrome only — not URL-synced; keyed by route scope. */
const opaquePaneChromeAtom = atom<Record<string, OpaquePaneChromeState>>({});

/** Storybook / tests: seed pane chrome on an isolated store before mount. */
export function seedOpaquePaneChrome(
  store: PaweheStore,
  scope: RouteSessionScope,
  seed: Partial<OpaquePaneChromeState>,
) {
  store.set(opaquePaneChromeAtom, {
    [scope]: { ...DEFAULT_OPAQUE_PANE_CHROME, ...seed },
  });
}

export type OpaquePaneChromeDefaults = Partial<OpaquePaneChromeState>;

const scopePaneDefaults = new Map<string, OpaquePaneChromeState>();

/**
 * Fallback chrome for a scope before the first write.
 * `PaweheStage` registers this so pane readers share the same seed.
 */
export function registerOpaquePaneChromeDefaults(
  scope: RouteSessionScope,
  defaults?: OpaquePaneChromeDefaults,
) {
  if (!defaults) {
    return;
  }
  scopePaneDefaults.set(scope, {
    ...DEFAULT_OPAQUE_PANE_CHROME,
    ...defaults,
  });
}

function fallbackPaneChrome(scope: RouteSessionScope): OpaquePaneChromeState {
  return scopePaneDefaults.get(scope) ?? DEFAULT_OPAQUE_PANE_CHROME;
}

export type OpaquePaneChrome = OpaquePaneChromeState & {
  toggleOpen: () => void;
  setOpen: (open: boolean) => void;
  togglePlacement: () => void;
  setWidthPx: (widthPx: number) => void;
  setHeightPx: (heightPx: number) => void;
};

/**
 * Session-backed opaque pane chrome for mukhda `SplitPanel`.
 *
 * Prefer `PaweheStage` for product routes. Open, edge, and size stay
 * chrome-only (not URL-synced) and survive drawer changes for this scope.
 * A resize writes only the active edge.
 */
export function useOpaquePaneChrome(scope: RouteSessionScope): OpaquePaneChrome {
  const [state, setState] = useAtom(opaquePaneChromeAtom);
  const chrome = state[scope] ?? fallbackPaneChrome(scope);

  const updateChrome = useCallback(
    (next: (previous: OpaquePaneChromeState) => OpaquePaneChromeState) => {
      setState((current) => {
        const previous = current[scope] ?? fallbackPaneChrome(scope);
        const resolved = next(previous);
        if (resolved === previous) {
          return current;
        }
        return { ...current, [scope]: resolved };
      });
    },
    [scope, setState],
  );

  const toggleOpen = useCallback(() => {
    updateChrome((previous) => ({ ...previous, open: !previous.open }));
  }, [updateChrome]);

  const setOpen = useCallback(
    (open: boolean) => {
      updateChrome((previous) => (previous.open === open ? previous : { ...previous, open }));
    },
    [updateChrome],
  );

  const togglePlacement = useCallback(() => {
    updateChrome((previous) => ({
      ...previous,
      placement: previous.placement === 'right' ? 'bottom' : 'right',
    }));
  }, [updateChrome]);

  const setWidthPx = useCallback(
    (widthPx: number) => {
      updateChrome((previous) =>
        previous.widthPx === widthPx ? previous : { ...previous, widthPx },
      );
    },
    [updateChrome],
  );

  const setHeightPx = useCallback(
    (heightPx: number) => {
      updateChrome((previous) =>
        previous.heightPx === heightPx ? previous : { ...previous, heightPx },
      );
    },
    [updateChrome],
  );

  return {
    ...chrome,
    toggleOpen,
    setOpen,
    togglePlacement,
    setWidthPx,
    setHeightPx,
  };
}
