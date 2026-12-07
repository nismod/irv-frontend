import type { ScaleBand } from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartBrushOverlayStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

import { CHART_MARGIN } from '../../shared/layout';
import { yearAtPixel } from '../../shared/utils/bands';

type SingleBarBrushSelectionProps = {
  selectedYear: number;
  innerWidth: number;
  innerHeight: number;
  xBand: ScaleBand<string>;
  bandYears: number[];
  formatValue: (value: number) => string;
  onYearCommit: (year: number) => void;
};

export function SingleBarBrushSelection({
  selectedYear,
  innerWidth,
  innerHeight,
  xBand,
  bandYears,
  formatValue,
  onYearCommit,
}: SingleBarBrushSelectionProps) {
  if (innerWidth <= 0 || innerHeight <= 0) {
    return null;
  }

  const markerX = xBand(String(selectedYear)) ?? 0;
  const markerWidth = xBand.bandwidth();
  const labelX = markerX + markerWidth / 2;

  const handleClick = (event: React.MouseEvent<SVGGElement>) => {
    const svg = event.currentTarget.ownerSVGElement;

    if (!svg) {
      return;
    }

    const rect = svg.getBoundingClientRect();
    const x = event.clientX - rect.left - CHART_MARGIN.left;
    const year = yearAtPixel(x, bandYears, xBand);

    if (year === null) {
      return;
    }

    onYearCommit(year);
  };

  return (
    <g style={{ cursor: 'pointer' }} onClick={handleClick}>
      <rect x={0} y={0} width={innerWidth} height={innerHeight} fill="transparent" />
      <rect
        x={markerX}
        y={0}
        width={markerWidth}
        height={innerHeight}
        {...chartBrushOverlayStyle()}
        style={{ pointerEvents: 'none' }}
      />
      <text
        x={labelX}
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
