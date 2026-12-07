import { atom, useAtom, useAtomValue, useStore } from 'jotai';
import { useCallback, useLayoutEffect } from 'react';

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

/**
 * Per-scope fallback chrome before the first write.
 * Lives on the jotai store so Storybook providers do not share module state.
 */
const opaquePaneChromeDefaultsAtom = atom<Record<string, OpaquePaneChromeState>>({});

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

function opaquePaneChromeEqual(
  left: OpaquePaneChromeState | undefined,
  right: OpaquePaneChromeState,
): boolean {
  return (
    left != null &&
    left.open === right.open &&
    left.placement === right.placement &&
    left.widthPx === right.widthPx &&
    left.heightPx === right.heightPx
  );
}

/**
 * Fallback chrome for a scope before the first write.
 * `PaweheStage` / `usePaweheStage` register this on the active store so pane
 * readers share the same seed without a module-level Map.
 * No-ops when the scope already holds an equal snapshot.
 */
export function registerOpaquePaneChromeDefaults(
  store: PaweheStore,
  scope: RouteSessionScope,
  defaults?: OpaquePaneChromeDefaults,
) {
  if (!defaults) {
    return;
  }
  const next: OpaquePaneChromeState = {
    ...DEFAULT_OPAQUE_PANE_CHROME,
    ...defaults,
  };
  const current = store.get(opaquePaneChromeDefaultsAtom);
  if (opaquePaneChromeEqual(current[scope], next)) {
    return;
  }
  store.set(opaquePaneChromeDefaultsAtom, {
    ...current,
    [scope]: next,
  });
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
 * A resize writes only the active edge. Defaults are store-scoped — not a
 * module Map — so isolated Storybook providers do not bleed.
 */
export function useOpaquePaneChrome(scope: RouteSessionScope): OpaquePaneChrome {
  const [state, setState] = useAtom(opaquePaneChromeAtom);
  const defaults = useAtomValue(opaquePaneChromeDefaultsAtom);
  const chrome = state[scope] ?? defaults[scope] ?? DEFAULT_OPAQUE_PANE_CHROME;

  const fallbackPaneChrome = useCallback((): OpaquePaneChromeState => {
    return defaults[scope] ?? DEFAULT_OPAQUE_PANE_CHROME;
  }, [defaults, scope]);

  const updateChrome = useCallback(
    (next: (previous: OpaquePaneChromeState) => OpaquePaneChromeState) => {
      setState((current) => {
        const previous = current[scope] ?? fallbackPaneChrome();
        const resolved = next(previous);
        if (resolved === previous) {
          return current;
        }
        return { ...current, [scope]: resolved };
      });
    },
    [fallbackPaneChrome, scope, setState],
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

/**
 * Registers `opaquePaneDefaults` on the nearest jotai store after paint.
 * Call from `usePaweheStage` so sibling chrome shares the same fallback.
 * Equality-guarded so re-renders do not loop when readers subscribe.
 */
export function useRegisterOpaquePaneChromeDefaults(
  scope: RouteSessionScope,
  defaults?: OpaquePaneChromeDefaults,
): void {
  const store = useStore();
  useLayoutEffect(() => {
    registerOpaquePaneChromeDefaults(store, scope, defaults);
  }, [defaults, scope, store]);
}
