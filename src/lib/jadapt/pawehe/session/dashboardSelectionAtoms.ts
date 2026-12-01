import { atom } from 'jotai';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';

/**
 * One pinned exclusive feature per dashboard scope. Not URL-mirrored.
 * Identity is `layerId` + `featureId`. `attributes` is the pick-time snapshot.
 */
export type DashboardSelection = {
  layerId: string;
  featureId: string;
  attributes: Readonly<Record<string, string>>;
};

/** Per-scope pinned exclusive features. Not URL-mirrored. */
export const dashboardSelectionsAtom = atom<Partial<Record<RouteSessionScope, DashboardSelection>>>(
  {},
);

function isSameSelection(
  left: DashboardSelection | null | undefined,
  right: DashboardSelection,
): boolean {
  return left?.layerId === right.layerId && left.featureId === right.featureId;
}

/** Pin `selection`, or drop the slot when `selection` is null. */
export const setDashboardSelectionAtom = atom(
  null,
  (
    get,
    set,
    {
      scope,
      selection,
    }: {
      scope: RouteSessionScope;
      selection: DashboardSelection | null;
    },
  ) => {
    const current = get(dashboardSelectionsAtom);
    const previous = current[scope] ?? null;

    if (selection == null) {
      if (!(scope in current)) {
        return;
      }
      const next = { ...current };
      delete next[scope];
      set(dashboardSelectionsAtom, next);
      return;
    }

    if (isSameSelection(previous, selection)) {
      return;
    }

    set(dashboardSelectionsAtom, {
      ...current,
      [scope]: selection,
    });
  },
);

/** Same feature toggles off; a different feature replaces. */
export const toggleDashboardSelectionAtom = atom(
  null,
  (
    get,
    set,
    {
      scope,
      selection,
    }: {
      scope: RouteSessionScope;
      selection: DashboardSelection;
    },
  ) => {
    const current = get(dashboardSelectionsAtom)[scope] ?? null;
    if (isSameSelection(current, selection)) {
      set(setDashboardSelectionAtom, { scope, selection: null });
      return;
    }
    set(setDashboardSelectionAtom, { scope, selection });
  },
);

/** Drop the pin for this scope. */
export const clearDashboardSelectionAtom = atom(null, (get, set, scope: RouteSessionScope) => {
  set(setDashboardSelectionAtom, { scope, selection: null });
});
