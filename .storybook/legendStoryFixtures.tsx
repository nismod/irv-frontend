/**
 * Storybook-only hosts for playfair legend stories (intrinsic / measured width).
 * Not part of the `@/lib/playfair` public API.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type LegendStoryHostProps = {
  /** Tailwind width class when the story needs a constrained host (e.g. `w-56`). */
  widthClass?: string;
  children: ReactNode;
};

/** Intrinsic-width host — optional width constraint only; no story chrome. */
export function LegendStoryIntrinsicHost({ widthClass, children }: LegendStoryHostProps) {
  if (!widthClass) {
    return children;
  }

  return <div className={widthClass}>{children}</div>;
}

type LegendStoryMeasuredHostProps = {
  widthClass?: string;
  children: (barWidth: number) => ReactNode;
};

/** Measured host — ResizeObserver reports inner width; optional width class only. */
export function LegendStoryMeasuredHost({
  widthClass = 'w-56',
  children,
}: LegendStoryMeasuredHostProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const updateWidth = () => {
      setBarWidth(element.clientWidth);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={cn(widthClass)}>
      {barWidth != null ? children(barWidth) : null}
    </div>
  );
}
