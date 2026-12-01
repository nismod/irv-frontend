import type { CameraPadding } from '@/lib/portolano/camera/cameraCommandTypes';
import type { MapPadding } from '@/lib/portolano/viewport/mapPadding';

/**
 * Expands a number or partial `CameraPadding` into a full four-side `MapPadding`.
 * Returns undefined when padding is omitted.
 */
export function toCameraPaddingObject(
  padding: number | CameraPadding | undefined,
): MapPadding | undefined {
  if (padding === undefined) {
    return undefined;
  }

  if (typeof padding === 'number') {
    return {
      top: padding,
      right: padding,
      bottom: padding,
      left: padding,
    };
  }

  return {
    top: padding.top ?? 0,
    right: padding.right ?? 0,
    bottom: padding.bottom ?? 0,
    left: padding.left ?? 0,
  };
}
