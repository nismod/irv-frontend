import { atom } from 'jotai';

import type { RouteSessionScope } from '@/lib/pawehe/session/routeSessionParamAtoms';
import type { FeaturePick, RasterPick } from '@/lib/portolano/interaction/featurePickTypes';

/** CSS pixels on the stage — not geographic coordinates. */
export type HoverPointer = {
  left: number;
  top: number;
};

/**
 * One hover per dashboard scope. Not URL-mirrored.
 * The overlay writes pointer plus hits. A non-map writer sends a feature pick
 * and `pointer: null` (highlight without a floating tooltip).
 */
export type DashboardHover = {
  /** One discrete feature under the pointer. Null on miss. */
  exclusivePick: FeaturePick | null;
  /** Stage CSS pixels when the map wrote the hover. Null when a non-map writer did. */
  pointer: HoverPointer | null;
  /** Pixel samples from stacked raster layers at the same pointer. Empty when none. */
  additiveRasters: readonly RasterPick[];
};

/** Cleared hover slot — no exclusive pick, pointer, or additive rasters. */
export const EMPTY_DASHBOARD_HOVER: DashboardHover = {
  exclusivePick: null,
  pointer: null,
  additiveRasters: [],
};

/** Per-scope hover state. Not URL-mirrored. */
export const dashboardHoversAtom = atom<Partial<Record<RouteSessionScope, DashboardHover>>>({});

function isSameFeaturePick(left: FeaturePick | null, right: FeaturePick | null): boolean {
  if (left === right) {
    return true;
  }
  if (!left || !right) {
    return false;
  }
  return left.layerId === right.layerId && left.featureId === right.featureId;
}

function isSamePointer(left: HoverPointer | null, right: HoverPointer | null): boolean {
  if (left === right) {
    return true;
  }
  if (!left || !right) {
    return false;
  }
  return left.left === right.left && left.top === right.top;
}

function isSameRasterPick(left: RasterPick, right: RasterPick): boolean {
  return (
    left.layerId === right.layerId &&
    left.color[0] === right.color[0] &&
    left.color[1] === right.color[1] &&
    left.color[2] === right.color[2] &&
    left.color[3] === right.color[3]
  );
}

function isSameRasters(left: readonly RasterPick[], right: readonly RasterPick[]): boolean {
  if (left === right) {
    return true;
  }
  if (left.length !== right.length) {
    return false;
  }
  return left.every((pick, index) => isSameRasterPick(pick, right[index]!));
}

/** True when two snapshots describe the same hover. */
function isSameDashboardHover(left: DashboardHover, right: DashboardHover): boolean {
  return (
    isSameFeaturePick(left.exclusivePick, right.exclusivePick) &&
    isSamePointer(left.pointer, right.pointer) &&
    isSameRasters(left.additiveRasters, right.additiveRasters)
  );
}

function isEmptyHover(hover: DashboardHover): boolean {
  return isSameDashboardHover(hover, EMPTY_DASHBOARD_HOVER);
}

/** Replace or clear the hover slot for one dashboard scope. */
export const setDashboardHoverAtom = atom(
  null,
  (
    get,
    set,
    {
      scope,
      hover,
    }: {
      scope: RouteSessionScope;
      hover: DashboardHover;
    },
  ) => {
    const current = get(dashboardHoversAtom);
    const previous = current[scope] ?? EMPTY_DASHBOARD_HOVER;

    if (isSameDashboardHover(previous, hover)) {
      return;
    }

    if (isEmptyHover(hover)) {
      if (!(scope in current)) {
        return;
      }
      const next = { ...current };
      delete next[scope];
      set(dashboardHoversAtom, next);
      return;
    }

    set(dashboardHoversAtom, {
      ...current,
      [scope]: hover,
    });
  },
);

/** Drop the hover slot for this scope. */
export const clearDashboardHoverAtom = atom(null, (get, set, scope: RouteSessionScope) => {
  const current = get(dashboardHoversAtom);
  if (!(scope in current)) {
    return;
  }

  const next = { ...current };
  delete next[scope];
  set(dashboardHoversAtom, next);
});
