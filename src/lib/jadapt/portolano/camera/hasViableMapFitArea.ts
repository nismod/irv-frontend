import { readMapPadding } from '@/lib/portolano/viewport/mapPadding';

type FitAreaMap = {
  getContainer: () => { clientWidth: number; clientHeight: number };
  getPadding: () => {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
};

/** True when the map surface has room for a bounds fit after current padding. */
export function hasViableMapFitArea(map: FitAreaMap): boolean {
  const container = map.getContainer();
  const width = container.clientWidth;
  const height = container.clientHeight;

  if (width <= 0 || height <= 0) {
    return false;
  }

  const padding = readMapPadding(map);

  return (
    Number.isFinite(padding.top) &&
    Number.isFinite(padding.right) &&
    Number.isFinite(padding.bottom) &&
    Number.isFinite(padding.left) &&
    padding.left + padding.right < width &&
    padding.top + padding.bottom < height
  );
}
