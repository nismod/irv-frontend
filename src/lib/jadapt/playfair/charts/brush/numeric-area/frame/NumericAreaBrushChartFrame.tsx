import { StyledAxisBottom } from '@/lib/playfair/charts/shared/axis/StyledAxisBottom';
import { StyledAxisLeft } from '@/lib/playfair/charts/shared/axis/StyledAxisLeft';
import {
  AreaClosed,
  curveMonotoneX,
  Group,
  type ScaleLinear,
} from '@/lib/playfair/charts/shared/visxComposedExports';
import { chartGuideLineStyle } from '@/lib/playfair/charts/theme/chartStyleRecipes';

import { CHART_HEIGHT, CHART_MARGIN } from '../../shared/layout';
import { resolveBrushChartStrokeData } from '../../shared/resolveBrushChartStrokeData';
import type { BrushChartPoint } from '../../shared/utils/years';

const catalogGuideLineStyle = chartGuideLineStyle({ muted: true });

type NumericAreaBrushChartFrameProps = {
  data: BrushChartPoint[];
  guideYears: number[];
  showGuides: boolean;
  connectGaps?: boolean;
  valueLabel: string;
  formatYTick?: (value: number) => string;
  innerHeight: number;
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  children?: React.ReactNode;
};

export function NumericAreaBrushChartFrame({
  data,
  guideYears,
  showGuides,
  connectGaps = false,
  valueLabel,
  formatYTick = (value) => String(Math.round(value)),
  innerHeight,
  xScale,
  yScale,
  children,
}: NumericAreaBrushChartFrameProps) {
  const [yDomainMin, yDomainMax] = yScale.domain() as [number, number];
  const { strokePoints, defined: strokeDefined } = resolveBrushChartStrokeData(data, connectGaps);

  return (
    <svg width="100%" height={CHART_HEIGHT} className="select-none">
      <Group left={CHART_MARGIN.left} top={CHART_MARGIN.top}>
        <text
          transform={`translate(${-(CHART_MARGIN.left - 10)}, ${innerHeight / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={9}
          fill="var(--muted-foreground)"
          style={{ userSelect: 'none' }}
        >
          {valueLabel}
        </text>

        <AreaClosed
          data={strokePoints}
          x={(point) => xScale(point.x)}
          y={(point) => yScale(point.y ?? 0)}
          yScale={yScale}
          curve={curveMonotoneX}
          defined={(point) => strokeDefined?.(point) ?? true}
          fill="currentColor"
          fillOpacity={0.15}
        />

        {showGuides && guideYears.length > 0
          ? guideYears.map((value) => (
              <line
                key={value}
                x1={xScale(value)}
                y1={0}
                x2={xScale(value)}
                y2={innerHeight}
                stroke={catalogGuideLineStyle.stroke}
                strokeOpacity={catalogGuideLineStyle.strokeOpacity}
                strokeWidth={catalogGuideLineStyle.strokeWidth}
                strokeDasharray={catalogGuideLineStyle.strokeDasharray}
                style={{ pointerEvents: 'none' }}
              />
            ))
          : null}

        <StyledAxisBottom
          top={innerHeight}
          scale={xScale}
          tickFormat={(value) => String(Math.round(Number(value)))}
        />
        <StyledAxisLeft
          scale={yScale}
          tickValues={[yDomainMin, yDomainMax]}
          tickFormat={(value) => formatYTick(Number(value))}
        />

        {children}
      </Group>
    </svg>
  );
}
