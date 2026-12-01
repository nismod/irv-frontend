import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

import {
  CursorTooltip,
  type CursorTooltipBounds,
  type CursorTooltipHorizontalPreference,
  type CursorTooltipVerticalPreference,
} from './CursorTooltip';

/**
 * Above opaque-pane / drawer / map chrome. The portal host owns stacking;
 * CursorTooltip’s inner z-1000 is relative to this fixed layer.
 */
const CURSOR_TOOLTIP_PORTAL_Z = 'z-2000';

type CursorTooltipPoint = { left: number; top: number };

type PortaledCursorTooltipProps = {
  /**
   * Pointer in the coordinate origin’s local space (plot or map overlay),
   * same units as `getBoundingClientRect` offsets. Null hides the card.
   */
  position: CursorTooltipPoint | null;
  /**
   * Client-space flip frame, read on each geometry tick (typically
   * `cursorTooltipViewportBounds`).
   */
  getClientBounds: () => CursorTooltipBounds | null;
  offset?: { x: number; y: number };
  verticalPreference?: CursorTooltipVerticalPreference;
  horizontalPreference?: CursorTooltipHorizontalPreference;
  children?: ReactNode;
  className?: string;
};

function samePoint(a: CursorTooltipPoint | null, b: CursorTooltipPoint | null): boolean {
  if (a == null || b == null) {
    return a === b;
  }
  return a.left === b.left && a.top === b.top;
}

function sameBounds(a: CursorTooltipBounds | null, b: CursorTooltipBounds | null): boolean {
  if (a == null || b == null) {
    return a === b;
  }
  return a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height;
}

function toClientPoint(originRect: DOMRect, local: CursorTooltipPoint): CursorTooltipPoint {
  return {
    left: originRect.left + local.left,
    top: originRect.top + local.top,
  };
}

const subscribeNoop = () => () => {};
const clientTrue = () => true;
const serverFalse = () => false;

/**
 * Body-portaled cursor card host shared by chart and map hover.
 *
 * Portals to `document.body` on a **`fixed inset-0`** layer so:
 * - ancestor `overflow` (opaque pane ScrollArea, BaseMap) cannot clip the card
 * - shrink-to-fit width measures against the full viewport
 * - the card stacks above stage chrome (drawer / opaque pane)
 *
 * Callers pass an origin-local `position` and a `getClientBounds` flip frame
 * (usually the visual viewport). Flip side prefs stay with the caller: charts
 * prefer above/left; map keeps default below/right.
 *
 * A zero-size probe finds the positioned origin via `offsetParent` (no host
 * ref threading). Geometry listeners attach to the origin once; pointer/bounds
 * remaps do not tear them down on every move.
 */
export function PortaledCursorTooltip({
  position,
  getClientBounds,
  offset,
  verticalPreference,
  horizontalPreference,
  children,
  className,
}: PortaledCursorTooltipProps) {
  const [origin, setOrigin] = useState<HTMLElement | null>(null);
  const [clientPointer, setClientPointer] = useState<CursorTooltipPoint | null>(null);
  const [clientBounds, setClientBounds] = useState<CursorTooltipBounds | null>(null);
  // Client-only portal target — false on SSR / first paint.
  const portalReady = useSyncExternalStore(subscribeNoop, clientTrue, serverFalse);

  // Latest inputs for geometry ticks without re-binding window listeners.
  const positionRef = useRef(position);
  const getClientBoundsRef = useRef(getClientBounds);
  useLayoutEffect(() => {
    positionRef.current = position;
    getClientBoundsRef.current = getClientBounds;
  }, [position, getClientBounds]);

  const probeRef = useCallback((node: HTMLDivElement | null) => {
    const parent = node?.offsetParent;
    setOrigin(parent instanceof HTMLElement ? parent : null);
  }, []);

  const applyGeometry = useCallback((host: HTMLElement) => {
    const originRect = host.getBoundingClientRect();
    const localPointer = positionRef.current;

    if (localPointer == null) {
      setClientPointer(null);
    } else {
      const nextPointer = toClientPoint(originRect, localPointer);
      setClientPointer((previous) => (samePoint(previous, nextPointer) ? previous : nextPointer));
    }

    const nextBounds = getClientBoundsRef.current();
    setClientBounds((previous) => (sameBounds(previous, nextBounds) ? previous : nextBounds));
  }, []);

  // Attach observers once per origin; remaps read refs for live pointer/bounds.
  useLayoutEffect(() => {
    if (!origin) {
      return;
    }

    const update = () => {
      applyGeometry(origin);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(origin);
    window.addEventListener('resize', update);
    // Capture scroll so ancestor ScrollArea / map chrome moves refresh client
    // geometry (ResizeObserver does not fire on ancestor scroll).
    window.addEventListener('scroll', update, true);
    const viewport = window.visualViewport;
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
    };
  }, [origin, applyGeometry]);

  // Remap when pointer / bounds getter change without rebinding listeners.
  useLayoutEffect(() => {
    if (!origin) {
      return;
    }
    applyGeometry(origin);
  }, [origin, position, getClientBounds, applyGeometry]);

  const tooltipPointer = origin ? clientPointer : null;
  const tooltipBounds = origin ? clientBounds : null;

  return (
    <>
      <div
        ref={probeRef}
        className="pointer-events-none absolute left-0 top-0 h-0 w-0"
        aria-hidden
      />
      {portalReady
        ? createPortal(
            <div className={`pointer-events-none fixed inset-0 ${CURSOR_TOOLTIP_PORTAL_Z}`}>
              <CursorTooltip
                position={tooltipPointer}
                bounds={tooltipBounds}
                offset={offset}
                verticalPreference={verticalPreference}
                horizontalPreference={horizontalPreference}
                className={className}
              >
                {children}
              </CursorTooltip>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
