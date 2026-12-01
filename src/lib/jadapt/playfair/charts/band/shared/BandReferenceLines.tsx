import type { ResolvedBandChartOrientation } from '@/lib/playfair/charts/band/shared/bandChartOrientation';
import type { BandChartScales } from '@/lib/playfair/charts/band/shared/useBandChartScales';
import type { BarReferenceLine } from '@/lib/playfair/charts/shared/interaction/chartTypes';
import { chartGuideLineStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type BandReferenceLinesProps = {
  orientation: ResolvedBandChartOrientation;
  referenceLines: BarReferenceLine[];
  valueScale: BandChartScales['valueScale'];
  innerWidth: number;
  innerHeight: number;
  minWidthForReferenceLines: number;
  formatReferenceValue: (value: number) => string;
};

/**
 * Dashed value-axis guides with optional labels.
 * Hidden below `minWidthForReferenceLines`. Shared by ranked and stacked bars.
 */
export function BandReferenceLines({
  orientation,
  referenceLines,
  valueScale,
  innerWidth,
  innerHeight,
  minWidthForReferenceLines,
  formatReferenceValue,
}: BandReferenceLinesProps) {
  if (innerWidth < minWidthForReferenceLines) {
    return null;
  }

  const guide = chartGuideLineStyle({
    muted: true,
    strokeWidth: 0.5,
  });

  return (
    <>
      {referenceLines.map((referenceLine, index) => {
        const valuePosition = valueScale(referenceLine.value) ?? 0;
        const refLabel = referenceLine.label ?? formatReferenceValue(referenceLine.value);
        const showLine = referenceLine.showLine ?? true;

        if (orientation === 'horizontal') {
          return (
            <g key={`${referenceLine.value}-${index}`}>
              {showLine ? (
                <line
                  x1={valuePosition}
                  y1={0}
                  x2={valuePosition}
                  y2={innerHeight}
                  className="pointer-events-none"
                  {...guide}
                />
              ) : null}
              <text
                x={valuePosition}
                y={referenceLine.sublabel ? -16 : -6}
                textAnchor="middle"
                fontSize={10}
                fill="currentColor"
                opacity={0.5}
                className="pointer-events-none"
              >
                {referenceLine.sublabel ? (
                  <>
                    <tspan x={valuePosition} dy={-10}>
                      {refLabel}
                    </tspan>
                    <tspan x={valuePosition} dy={10}>
                      {referenceLine.sublabel}
                    </tspan>
                  </>
                ) : (
                  refLabel
                )}
              </text>
            </g>
          );
        }

        return (
          <g key={`${referenceLine.value}-${index}`}>
            {showLine ? (
              <line
                x1={0}
                y1={valuePosition}
                x2={innerWidth}
                y2={valuePosition}
                className="pointer-events-none"
                {...guide}
              />
            ) : null}
            <text
              x={innerWidth + 4}
              y={valuePosition}
              textAnchor="start"
              dominantBaseline="middle"
              fontSize={10}
              fill="currentColor"
              opacity={0.5}
              className="pointer-events-none"
            >
              {refLabel}
            </text>
          </g>
        );
      })}
    </>
  );
}
