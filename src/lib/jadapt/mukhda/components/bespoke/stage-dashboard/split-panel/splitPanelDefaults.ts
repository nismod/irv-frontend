import {
  MUK_STAGE_SPLIT_OPAQUE_DEFAULT_HEIGHT_PX,
  MUK_STAGE_SPLIT_OPAQUE_DEFAULT_WIDTH_PX,
} from '@/lib/mukhda/styles/stageDimensions';

/** Which edge of the split-panel area hosts the opaque pane. */
export type SplitPanelPlacement = 'right' | 'bottom';

export const SPLIT_PANEL_GROUP_ID = 'muk-split-panel';
export const SPLIT_PANEL_TRANSPARENT_ID = 'split-transparent';
export const SPLIT_PANEL_OPAQUE_ID = 'split-opaque';

/**
 * Drag floor for the opaque pane. The catalogue minimum applies unless the
 * controlled size is already below it (narrow Storybook docs frames).
 */
export function resolveOpaqueDragMinPx(requestedPx: number, catalogueMinPx: number): number {
  return Math.min(catalogueMinPx, requestedPx);
}

export const DEFAULT_OPAQUE_WIDTH_PX = MUK_STAGE_SPLIT_OPAQUE_DEFAULT_WIDTH_PX;
export const DEFAULT_OPAQUE_HEIGHT_PX = MUK_STAGE_SPLIT_OPAQUE_DEFAULT_HEIGHT_PX;
