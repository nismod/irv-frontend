import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { useParentSize } from '@/lib/playfair/charts/shared/visxXYChartExports';

const CHART_MIN_WIDTH = 10;
/** visx defaults to 300ms, which lags behind the pane drag. rAF already batches frames. */
const CHART_RESIZE_DEBOUNCE_MS = 0;

type ChartViewportProps = {
  className?: string;
  children: (params: { width: number }) => ReactNode;
};

/**
 * Width-measuring chart shell. The plot lives in normal document flow so an
 * ancestor pane can be the only scroller — this wrapper does not clip height.
 *
 * Width source of truth is `useParentSize` (ResizeObserver). While that report
 * is still unusable (common when an ancestor such as StageMasonry gains real
 * width one commit after mount), a second ResizeObserver on the measure node
 * fills in via `getBoundingClientRect` — same pattern as mukhda StageMasonry.
 */
export function ChartViewport({ className = 'w-full', children }: ChartViewportProps) {
  const { parentRef, width } = useParentSize({
    ignoreDimensions: ['height', 'top', 'left'],
    debounceTime: CHART_RESIZE_DEBOUNCE_MS,
  });
  const [layoutWidth, setLayoutWidth] = useState(0);
  const elementRef = useRef<HTMLDivElement | null>(null);

  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      elementRef.current = node;
      parentRef(node);
    },
    [parentRef],
  );

  const measuredWidth = Math.round(width);
  const hasMeasuredWidth = measuredWidth >= CHART_MIN_WIDTH;

  useLayoutEffect(() => {
    if (hasMeasuredWidth) {
      return;
    }

    const element = elementRef.current;
    if (!element) {
      return;
    }

    const updateLayoutWidth = () => {
      const nextWidth = Math.round(element.getBoundingClientRect().width);
      if (nextWidth >= CHART_MIN_WIDTH) {
        setLayoutWidth((prev) => (prev === nextWidth ? prev : nextWidth));
      }
    };

    updateLayoutWidth();
    const observer = new ResizeObserver(updateLayoutWidth);
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [hasMeasuredWidth]);

  const effectiveWidth = hasMeasuredWidth
    ? measuredWidth
    : layoutWidth >= CHART_MIN_WIDTH
      ? layoutWidth
      : 0;

  return (
    <div className={cn('h-auto overflow-visible', className)}>
      <div ref={mergedRef} className="h-0 w-full overflow-hidden" aria-hidden />
      {effectiveWidth >= CHART_MIN_WIDTH ? children({ width: effectiveWidth }) : null}
    </div>
  );
}
