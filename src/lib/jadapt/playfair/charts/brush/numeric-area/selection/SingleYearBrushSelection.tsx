import type { ScaleLinear } from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartBrushOverlayStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

import { CHART_MARGIN } from '../../shared/layout';
import { snapBrushValue } from '../../shared/utils/years';

type SingleYearBrushSelectionProps = {
  selectedYear: number;
  innerWidth: number;
  innerHeight: number;
  xScale: ScaleLinear<number, number>;
  snapTargets: number[] | null;
  fullRange: [number, number];
  formatValue: (value: number) => string;
  onYearCommit: (year: number) => void;
};

export function SingleYearBrushSelection({
  selectedYear,
  innerWidth,
  innerHeight,
  xScale,
  snapTargets,
  fullRange,
  formatValue,
  onYearCommit,
}: SingleYearBrushSelectionProps) {
  if (innerWidth <= 0 || innerHeight <= 0) {
    return null;
  }

  const markerX = xScale(selectedYear);

  const handleClick = (event: React.MouseEvent<SVGGElement>) => {
    const svg = event.currentTarget.ownerSVGElement;

    if (!svg) {
      return;
    }

    const rect = svg.getBoundingClientRect();
    const x = event.clientX - rect.left - CHART_MARGIN.left;
    const clickedValue = xScale.invert(x);
    const year = snapBrushValue({
      value: clickedValue,
      snapTargets,
      fullRange,
    });

    onYearCommit(year);
  };

  return (
    <g style={{ cursor: 'pointer' }} onClick={handleClick}>
      <rect x={0} y={0} width={innerWidth} height={innerHeight} fill="transparent" />
      <rect
        x={markerX - 4}
        y={0}
        width={8}
        height={innerHeight}
        {...chartBrushOverlayStyle()}
        style={{ pointerEvents: 'none' }}
      />
      <text
        x={markerX}
        y={-6}
        textAnchor="middle"
        fontSize={10}
        fill="currentColor"
        style={{ userSelect: 'none' }}
      >
        {formatValue(selectedYear)}
      </text>
    </g>
  );
}
