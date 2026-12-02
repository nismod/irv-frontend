import { StyledAxisBottom } from '@/lib/playfair/charts/shared/axis/StyledAxisBottom';
import { StyledAxisLeft } from '@/lib/playfair/charts/shared/axis/StyledAxisLeft';
import {
  Bar,
  Group,
  type ScaleBand,
  type ScaleLinear,
} from '@/lib/playfair/charts/shared/visxComposedExports';

import { CHART_HEIGHT, CHART_MARGIN } from '../../shared/layout';
import type { BrushChartPoint } from '../../shared/utils/years';

type NumericBarBrushChartFrameProps = {
  data: BrushChartPoint[];
  valueLabel: string;
  innerHeight: number;
  xBand: ScaleBand<string>;
  yScale: ScaleLinear<number, number>;
  children?: React.ReactNode;
};

export function NumericBarBrushChartFrame({
  data,
  valueLabel,
  innerHeight,
  xBand,
  yScale,
  children,
}: NumericBarBrushChartFrameProps) {
  const yMax = Math.max(1, ...data.map((point) => point.y ?? 0));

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

        {data.map((point) => {
          const barX = xBand(String(point.x));

          if (barX === undefined) {
            return null;
          }

          const yValue = point.y ?? 0;
          const barHeight = innerHeight - yScale(yValue);

          return (
            <Bar
              key={point.x}
              x={barX}
              y={yScale(yValue)}
              width={xBand.bandwidth()}
              height={barHeight}
              fill="currentColor"
              fillOpacity={0.55}
              rx={1}
            />
          );
        })}

        <StyledAxisBottom top={innerHeight} scale={xBand} tickFormat={(value) => String(value)} />
        <StyledAxisLeft
          scale={yScale}
          tickValues={[0, Math.ceil(yMax)]}
          tickFormat={(value) => String(Math.round(Number(value)))}
        />

        {children}
      </Group>
    </svg>
  );
}
