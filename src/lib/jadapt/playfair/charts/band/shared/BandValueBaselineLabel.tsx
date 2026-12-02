import { BAND_CHART_VALUE_BASELINE_LABEL_TOP_OFFSET } from '@/lib/playfair/charts/band/shared/bandChartLayoutTokens';
import { chartAxisTickLabelProps } from '@/lib/playfair/charts/theme/chartStyleRecipes';

const baselineLabelStyle = chartAxisTickLabelProps();

type BandValueBaselineLabelProps = {
  x: number;
  label: string;
};

/** Zero / min tick label centered above the value baseline (horizontal band charts). */
export function BandValueBaselineLabel({ x, label }: BandValueBaselineLabelProps) {
  return (
    <text
      x={x}
      y={-BAND_CHART_VALUE_BASELINE_LABEL_TOP_OFFSET}
      textAnchor="middle"
      fontSize={baselineLabelStyle.fontSize}
      fill={baselineLabelStyle.fill}
      opacity={baselineLabelStyle.opacity}
      fontFamily={baselineLabelStyle.fontFamily}
      className="pointer-events-none"
    >
      {label}
    </text>
  );
}
