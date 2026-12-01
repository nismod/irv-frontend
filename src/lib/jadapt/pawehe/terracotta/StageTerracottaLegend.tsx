import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { LegendEncodingStatus } from '@/lib/pawehe/legend/LegendEncodingStatus';
import {
  terracottaLegendBoundLabels,
  terracottaLegendStops,
} from '@/lib/pawehe/terracotta/terracottaLegendStops';
import type { NumberFormatter } from '@/lib/playfair/format/spec/numberFormatSpec';
import { ContinuousColorLegend } from '@/lib/playfair/legend/continuous/ContinuousColorLegend';
import { QualitativeLegend } from '@/lib/playfair/legend/qualitative/QualitativeLegend';
import { LegendFrame } from '@/lib/playfair/legend/shared/LegendFrame';
import { LegendTitle } from '@/lib/playfair/legend/shared/LegendTitle';
import type { ColorLegendEntry } from '@/lib/playfair/scales/channels/color/colorScaleTypes';
import { stretchTerracottaColormapStops } from '@/lib/portolano/layers/terracotta/terracottaColormap';
import { useTerracottaColormap } from '@/lib/portolano/layers/terracotta/useTerracottaColormap';

type StageTerracottaStretchLegendProps = {
  /** Optional encoding title. Omit for a bar-only legend. */
  title?: ReactNode;
  colormapUrl: string;
  scheme: string;
  range: readonly [number, number];
  /** Saturation at each end — prefixes ≤ / ≥. */
  rangeTruncated?: readonly [boolean, boolean];
  formatValue: NumberFormatter;
  items?: undefined;
};

type StageTerracottaExplicitLegendProps = {
  title?: ReactNode;
  /** Class rows for an explicit (non-stretch) colormap. */
  items: readonly ColorLegendEntry[];
  colormapUrl?: undefined;
  scheme?: undefined;
  range?: undefined;
  rangeTruncated?: undefined;
  formatValue?: undefined;
};

export type StageTerracottaLegendProps =
  StageTerracottaStretchLegendProps | StageTerracottaExplicitLegendProps;

/**
 * In-card terracotta legend. Stretch fetches the colormap and paints a
 * continuous ramp. Pending / failure keep a reserved encoding status row so
 * card `detail` height stays stable. Explicit uses caller-supplied class rows.
 */
export function StageTerracottaLegend(props: StageTerracottaLegendProps) {
  if (props.items != null) {
    return (
      <LegendFrame className="w-full" header={legendHeader(props.title)}>
        <QualitativeLegend items={props.items} />
      </LegendFrame>
    );
  }

  return (
    <StretchLegend
      title={props.title}
      colormapUrl={props.colormapUrl}
      scheme={props.scheme}
      range={props.range}
      rangeTruncated={props.rangeTruncated}
      formatValue={props.formatValue}
    />
  );
}

function StretchLegend({
  title,
  colormapUrl,
  scheme,
  range,
  rangeTruncated,
  formatValue,
}: StageTerracottaStretchLegendProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState<number | null>(null);
  const { stops, isPending, error } = useTerracottaColormap({
    colormapUrl,
    scheme,
  });
  const header = legendHeader(title);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const updateWidth = () => {
      setBarWidth(host.clientWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(host);
    return () => observer.disconnect();
  }, [stops]);

  if (!stops) {
    return (
      <LegendFrame className="w-full" header={header}>
        <LegendEncodingStatus kind={error || !isPending ? 'error' : 'pending'} />
      </LegendFrame>
    );
  }

  const entries = stretchTerracottaColormapStops(stops, range);
  const { minLabel, maxLabel } = terracottaLegendBoundLabels(range, rangeTruncated, formatValue);

  return (
    <LegendFrame className="w-full" header={header}>
      {/* h-10 matches LegendStatusRow / ContinuousColorLegend (bar + labels). */}
      <div ref={hostRef} className="h-10 w-full">
        {barWidth != null ? (
          <ContinuousColorLegend
            barWidth={barWidth}
            stops={terracottaLegendStops(entries, range)}
            minLabel={minLabel}
            maxLabel={maxLabel}
          />
        ) : null}
      </div>
    </LegendFrame>
  );
}

function legendHeader(title: ReactNode) {
  return hasRenderableContent(title) ? <LegendTitle>{title}</LegendTitle> : undefined;
}
