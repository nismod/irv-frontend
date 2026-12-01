import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import {
  placeCursorTooltip,
  type CursorTooltipBounds,
  type CursorTooltipHorizontalPreference,
  type CursorTooltipSize,
  type CursorTooltipVerticalPreference,
} from './placeCursorTooltip';

export type {
  CursorTooltipBounds,
  CursorTooltipHorizontalPreference,
  CursorTooltipVerticalPreference,
};

const DEFAULT_OFFSET = { x: 16, y: 0 } as const;

type CursorTooltipProps = {
  /** Container-relative position; null hides the tooltip. */
  position: { left: number; top: number } | null;
  offset?: { x: number; y: number };
  /**
   * Flip decision frame (same coordinates as `position`). Omit or pass null for
   * a plain offset. Does not clamp — the card may overhang this rectangle.
   * Portaled chart/map cards pass the visual viewport in client/fixed space.
   */
  bounds?: CursorTooltipBounds | null;
  /**
   * Vertical flip policy. Map keeps default `below`; charts pass `above`.
   */
  verticalPreference?: CursorTooltipVerticalPreference;
  /**
   * Horizontal flip policy. Map keeps default `right`; charts pass `left`
   * (sticky until left clips harder than right, matching prefer-above).
   */
  horizontalPreference?: CursorTooltipHorizontalPreference;
  children?: ReactNode;
  className?: string;
};

/**
 * Positions children at a controlled point. `position` is relative to the
 * positioned ancestor (or client space when rendered inside
 * `PortaledCursorTooltip`). Layout stays at `left/top: 0` and placement uses
 * `transform: translate` so absolute shrink-to-fit is not squeezed by an edge
 * `left`. Optional `bounds` only drives flip.
 *
 * Size is measured with `ResizeObserver` (async callbacks). While `position` is
 * null, any stored size is ignored in render so the card stays hidden without
 * clearing state inside the layout effect. Hidden until measured so the first
 * paint is not an unflipped flash.
 *
 * Storybook and in-tree demos use this directly. Live chart and map hover go
 * through `PortaledCursorTooltip` so overflow and stage chrome cannot clip or
 * cover the card. Callers own coordinates; no session imports here.
 */
export function CursorTooltip({
  position,
  offset = DEFAULT_OFFSET,
  bounds = null,
  verticalPreference = 'below',
  horizontalPreference = 'right',
  children,
  className,
}: CursorTooltipProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<CursorTooltipSize | null>(null);
  /** Ignore stale measurements when the tooltip is not positioned. */
  const effectiveSize = position == null ? null : size;
  const ready = effectiveSize != null && effectiveSize.width > 0 && effectiveSize.height > 0;

  useLayoutEffect(() => {
    if (!position) {
      return;
    }

    const node = rootRef.current;
    if (!node) {
      return;
    }

    const observer = new ResizeObserver(() => {
      const next = {
        width: node.offsetWidth,
        height: node.offsetHeight,
      };
      setSize((previous) =>
        previous != null && previous.width === next.width && previous.height === next.height
          ? previous
          : next,
      );
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [position]);

  if (!position || !hasRenderableContent(children)) {
    return null;
  }

  const placed = ready
    ? placeCursorTooltip({
        pointer: position,
        offset,
        tooltipSize: effectiveSize,
        bounds,
        verticalPreference,
        horizontalPreference,
      })
    : null;

  return (
    <div
      ref={rootRef}
      className={cn('pointer-events-none absolute z-1000', className)}
      style={{
        // Origin layout keeps shrink-to-fit unconstrained; translate paints.
        left: 0,
        top: 0,
        transform: placed ? `translate(${placed.left}px, ${placed.top}px)` : undefined,
        visibility: placed ? 'visible' : 'hidden',
      }}
    >
      {children}
    </div>
  );
}
