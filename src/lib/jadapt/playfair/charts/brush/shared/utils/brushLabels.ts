import {
  BRUSH_HANDLE_LABEL_CLOSE_THRESHOLD_PX,
  BRUSH_HANDLE_LABEL_COLLAPSE_THRESHOLD_PX,
} from '../layout';

/** Round then format — shared by handle label layout (keeps brushLabels free of TSX). */
export function formatLabelValue(value: number, formatValue: (value: number) => string) {
  return formatValue(Math.round(value));
}

export type BrushLabelPixels = {
  startX: number;
  endX: number;
};

export type BrushRangeLabelAnchor = 'start' | 'middle' | 'end';

export type BrushRangeLabelSpec = {
  x: number;
  textAnchor: BrushRangeLabelAnchor;
  text: string;
};

export type BrushRangeLabelLayout = {
  start: BrushRangeLabelSpec;
  end: BrushRangeLabelSpec | null;
  collapsed: boolean;
};

type BrushStateRef = {
  state?: {
    extent: {
      x0: number;
      x1: number;
    };
  };
};

/** Read the live brush handle pixels from the visx BaseBrush instance. */
export function readBrushExtentPixels(brushRef: BrushStateRef | null): BrushLabelPixels | null {
  const extent = brushRef?.state?.extent;

  if (!extent || extent.x0 < 0 || extent.x1 < 0) {
    return null;
  }

  return {
    startX: Math.min(extent.x0, extent.x1),
    endX: Math.max(extent.x0, extent.x1),
  };
}

function clampOutward(value: number, bound: number, direction: 'min' | 'max') {
  return direction === 'min' ? Math.max(value, bound) : Math.min(value, bound);
}

/** Layout range brush handle labels so they do not overlap when handles are close. */
export function resolveBrushRangeLabelLayout({
  startX,
  endX,
  startValue,
  endValue,
  formatValue,
  closeThresholdPx = BRUSH_HANDLE_LABEL_CLOSE_THRESHOLD_PX,
  collapseThresholdPx = BRUSH_HANDLE_LABEL_COLLAPSE_THRESHOLD_PX,
  innerWidth,
}: {
  startX: number;
  endX: number;
  startValue: number;
  endValue: number;
  formatValue: (value: number) => string;
  closeThresholdPx?: number;
  collapseThresholdPx?: number;
  innerWidth?: number;
}): BrushRangeLabelLayout {
  const leftX = Math.min(startX, endX);
  const rightX = Math.max(startX, endX);
  const distance = rightX - leftX;
  const midX = (leftX + rightX) / 2;

  const startLabel = formatLabelValue(startValue, formatValue);
  const endLabel = formatLabelValue(endValue, formatValue);
  const spanText = startLabel === endLabel ? startLabel : `${startLabel}–${endLabel}`;

  const clampX = (x: number) => {
    if (innerWidth === undefined) {
      return x;
    }

    return clampOutward(clampOutward(x, 0, 'min'), innerWidth, 'max');
  };

  if (distance < collapseThresholdPx || distance < closeThresholdPx) {
    return {
      collapsed: true,
      start: {
        x: clampX(midX),
        textAnchor: 'middle',
        text: spanText,
      },
      end: null,
    };
  }

  return {
    collapsed: false,
    start: {
      x: clampX(leftX),
      textAnchor: 'middle',
      text: startLabel,
    },
    end: {
      x: clampX(rightX),
      textAnchor: 'middle',
      text: endLabel,
    },
  };
}
