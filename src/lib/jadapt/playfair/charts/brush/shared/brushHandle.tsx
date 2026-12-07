import type { BrushHandleRenderProps } from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartBrushHandleStrokeStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

const brushHandleStrokeStyle = chartBrushHandleStrokeStyle();

export function CustomBrushHandle({ x, height, isBrushActive }: BrushHandleRenderProps) {
  const pathWidth = 8;
  const pathHeight = 15;

  if (!isBrushActive) {
    return null;
  }

  return (
    <g transform={`translate(${x + pathWidth / 2}, ${(height - pathHeight) / 2})`}>
      <path
        fill="var(--background)"
        fillOpacity="0.95"
        d="M -4.5 0.5 L 3.5 0.5 L 3.5 15.5 L -4.5 15.5 L -4.5 0.5 M -1.5 4 L -1.5 12 M 0.5 4 L 0.5 12"
        stroke="currentColor"
        strokeOpacity={brushHandleStrokeStyle.strokeOpacity}
        strokeWidth="1"
        style={{ cursor: 'ew-resize' }}
      />
    </g>
  );
}

export function formatLabelValue(value: number, formatValue: (value: number) => string) {
  return formatValue(Math.round(value));
}
