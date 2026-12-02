import { BRUSH_HANDLE_LABEL_Y } from './layout';
import { resolveBrushRangeLabelLayout, type BrushLabelPixels } from './utils/brushLabels';

type BrushRangeHandleLabelsProps = {
  labelPixels: BrushLabelPixels;
  rangeStart: number;
  rangeEnd: number;
  formatValue: (value: number) => string;
  innerWidth?: number;
};

const labelStyle = { userSelect: 'none' } as const;

export function BrushRangeHandleLabels({
  labelPixels,
  rangeStart,
  rangeEnd,
  formatValue,
  innerWidth,
}: BrushRangeHandleLabelsProps) {
  const layout = resolveBrushRangeLabelLayout({
    startX: labelPixels.startX,
    endX: labelPixels.endX,
    startValue: rangeStart,
    endValue: rangeEnd,
    formatValue,
    innerWidth,
  });

  if (layout.collapsed || !layout.end) {
    return (
      <text
        x={layout.start.x}
        y={BRUSH_HANDLE_LABEL_Y}
        textAnchor={layout.start.textAnchor}
        fontSize={10}
        fill="currentColor"
        style={labelStyle}
      >
        {layout.start.text}
      </text>
    );
  }

  return (
    <>
      <text
        x={layout.start.x}
        y={BRUSH_HANDLE_LABEL_Y}
        textAnchor={layout.start.textAnchor}
        fontSize={10}
        fill="currentColor"
        style={labelStyle}
      >
        {layout.start.text}
      </text>
      <text
        x={layout.end.x}
        y={BRUSH_HANDLE_LABEL_Y}
        textAnchor={layout.end.textAnchor}
        fontSize={10}
        fill="currentColor"
        style={labelStyle}
      >
        {layout.end.text}
      </text>
    </>
  );
}
