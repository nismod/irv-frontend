import type {
  BaseBrushState,
  Bounds,
  ScaleBand,
  ScaleLinear,
  UpdateBrush,
} from '@/lib/playfair/charts/shared/visxComposedExports';

import { bandRangeToPixels, yearAtPixel } from './utils/bands';
import { readBrushExtentPixels, type BrushLabelPixels } from './utils/brushLabels';
import { snapBrushRange } from './utils/years';

export type RangeBrushDisplayExtent = {
  x0: number;
  x1: number;
};

export type RangeBrushRuntimeApi = {
  state?: BaseBrushState;
  getExtent: (
    start: Partial<{ x: number; y: number }>,
    end: Partial<{ x: number; y: number }>,
  ) => { x0: number; x1: number; y0: number; y1: number };
  updateBrush: (updater: UpdateBrush) => void;
};

export const RANGE_BRUSH_MOVE_EPSILON = 1e-9;

export function linearRangeToLabelPixels(
  range: [number, number],
  xScale: ScaleLinear<number, number>,
): BrushLabelPixels {
  return {
    startX: xScale(range[0]),
    endX: xScale(range[1]),
  };
}

/** Label pixels and year values for a linear (area) range brush. */
export function resolveLinearRangeBrushLabels({
  previewLabelPixels,
  displayExtent,
  xScale,
}: {
  previewLabelPixels: BrushLabelPixels | null;
  displayExtent: RangeBrushDisplayExtent;
  xScale: ScaleLinear<number, number>;
}) {
  if (previewLabelPixels) {
    return {
      labelPixels: previewLabelPixels,
      rangeStart: xScale.invert(previewLabelPixels.startX),
      rangeEnd: xScale.invert(previewLabelPixels.endX),
    };
  }

  return {
    labelPixels: linearRangeToLabelPixels([displayExtent.x0, displayExtent.x1], xScale),
    rangeStart: displayExtent.x0,
    rangeEnd: displayExtent.x1,
  };
}

/** Label pixels and year values for a band (bar) range brush. */
export function resolveBandRangeBrushLabels({
  previewLabelPixels,
  displayExtent,
  xBand,
  bandYears,
}: {
  previewLabelPixels: BrushLabelPixels | null;
  displayExtent: RangeBrushDisplayExtent;
  xBand: ScaleBand<string>;
  bandYears: number[];
}) {
  const restLabelPixels = bandRangeToPixels([displayExtent.x0, displayExtent.x1], xBand);

  if (!previewLabelPixels) {
    return {
      labelPixels: restLabelPixels,
      rangeStart: displayExtent.x0,
      rangeEnd: displayExtent.x1,
    };
  }

  return {
    labelPixels: previewLabelPixels,
    rangeStart: yearAtPixel(previewLabelPixels.startX, bandYears, xBand) ?? displayExtent.x0,
    rangeEnd: yearAtPixel(previewLabelPixels.endX, bandYears, xBand) ?? displayExtent.x1,
  };
}

/** Apply snapped range to local label state, then notify the caller. */
export function commitSnappedBrushRange({
  next,
  labelPixels,
  setDisplayExtent,
  setPreviewLabelPixels,
  onRangeCommit,
}: {
  next: [number, number];
  labelPixels: BrushLabelPixels;
  setDisplayExtent: (extent: RangeBrushDisplayExtent) => void;
  setPreviewLabelPixels: (pixels: BrushLabelPixels) => void;
  onRangeCommit: (range: [number, number]) => void;
}) {
  setDisplayExtent({ x0: next[0], x1: next[1] });
  setPreviewLabelPixels(labelPixels);
  onRangeCommit(next);
}

/** Move the visx brush handles to match snapped label pixels. */
export function applyBrushExtentPixels(
  brushRef: RangeBrushRuntimeApi | null,
  labelPixels: BrushLabelPixels,
) {
  if (!brushRef) {
    return;
  }

  brushRef.updateBrush(
    createBrushExtentUpdater(labelPixels.startX, labelPixels.endX, brushRef.getExtent),
  );
}

export function createBrushExtentUpdater(
  startX: number,
  endX: number,
  getExtent: RangeBrushRuntimeApi['getExtent'],
): UpdateBrush {
  const newExtent = getExtent({ x: startX }, { x: endX });

  return (previousBrush: Readonly<BaseBrushState>) => ({
    ...previousBrush,
    start: { y: newExtent.y0, x: newExtent.x0 },
    end: { y: newExtent.y1, x: newExtent.x1 },
    extent: newExtent,
  });
}

/** Snap, commit label state, sync handles, and notify the caller on brush release. */
export function finishRangeBrushDrag({
  domain,
  snapTargets,
  fullRange,
  rangeToLabelPixels,
  brushRef,
  setDisplayExtent,
  setPreviewLabelPixels,
  onRangeCommit,
}: {
  domain: Bounds;
  snapTargets: number[] | null;
  fullRange: [number, number];
  rangeToLabelPixels: (range: [number, number]) => BrushLabelPixels;
  brushRef: RangeBrushRuntimeApi | null;
  setDisplayExtent: (extent: RangeBrushDisplayExtent) => void;
  setPreviewLabelPixels: (pixels: BrushLabelPixels) => void;
  onRangeCommit: (range: [number, number]) => void;
}) {
  const next = snapBrushRange({
    rawStart: domain.x0,
    rawEnd: domain.x1,
    snapTargets,
    fullRange,
  });
  const snappedPixels = rangeToLabelPixels(next);

  commitSnappedBrushRange({
    next,
    labelPixels: snappedPixels,
    setDisplayExtent,
    setPreviewLabelPixels,
    onRangeCommit,
  });
  applyBrushExtentPixels(brushRef, snappedPixels);
}

/** Track live handle pixels while the user drags a range brush. */
export function handleRangeBrushChange(
  domain: Bounds | null,
  {
    isBrushingRef,
    brushAnchorRef,
    brushRef,
    setPreviewLabelPixels,
  }: {
    isBrushingRef: { current: boolean };
    brushAnchorRef: { current: { x0: number; x1: number } | null };
    brushRef: RangeBrushRuntimeApi | null;
    setPreviewLabelPixels: (pixels: BrushLabelPixels) => void;
  },
) {
  if (!domain || !isBrushingRef.current) {
    return;
  }

  if (!brushAnchorRef.current) {
    brushAnchorRef.current = { x0: domain.x0, x1: domain.x1 };
    return;
  }

  const moved =
    Math.abs(domain.x0 - brushAnchorRef.current.x0) > RANGE_BRUSH_MOVE_EPSILON ||
    Math.abs(domain.x1 - brushAnchorRef.current.x1) > RANGE_BRUSH_MOVE_EPSILON;

  if (!moved) {
    return;
  }

  const pixels = readBrushExtentPixels(brushRef);
  if (pixels) {
    setPreviewLabelPixels(pixels);
  }
}
