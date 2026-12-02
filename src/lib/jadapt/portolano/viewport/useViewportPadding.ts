import { useEffect, useRef, useState, type RefObject } from 'react';

import type { BaseMapRef } from '@/lib/portolano/shared/mapRefTypes';
import { getOverlayAwarePadding } from '@/lib/portolano/viewport/getOverlayAwarePadding';
import {
  isPaddingNearEqual,
  ZERO_MAP_PADDING,
  type MapPadding,
} from '@/lib/portolano/viewport/mapPadding';

/** How often to retry observing map / viewport while either is missing. */
const MAP_CONTAINER_POLL_MS = 50;

function syncObservedElement(
  observer: ResizeObserver,
  previous: HTMLElement | null,
  next: HTMLElement | null,
): HTMLElement | null {
  if (previous === next) {
    return previous;
  }
  if (previous) {
    observer.unobserve(previous);
  }
  if (next) {
    observer.observe(next);
  }
  return next;
}

/** Drop detached nodes — measured targets can unmount independently of refs. */
function connectedElement(element: HTMLElement | null | undefined): HTMLElement | null {
  if (!element?.isConnected) {
    return null;
  }
  return element;
}

export type ViewportPaddingMeasure = {
  /** Latest inset. `ZERO_MAP_PADDING` until `ready`, and when the hole is the full map. */
  padding: MapPadding;
  /**
   * True after both the map container and the hole have been measured.
   * A zero `padding` with `ready` means the hole really is the full map.
   */
  ready: boolean;
};

/**
 * Live `MapPadding` from the map container vs a caller-owned visible-hole
 * element (`viewportRef`). No DOM selectors. Does not run camera commands.
 *
 * `ready` stays false until both nodes exist. After a live measure, missing
 * nodes keep the last inset. `remountKey` is the only reset (scroll unmounts
 * the hole) — it restarts observe + poll.
 *
 * `trackingActive` remeasures every animation frame during CSS size
 * transitions. It only starts or stops that loop — it does not remount
 * the observer or clear `ready`. Camera commands must use `map-surface`
 * framing while padding is non-zero.
 */
export function useViewportPadding({
  mapRef,
  viewportRef,
  remountKey,
  trackingActive = false,
}: {
  mapRef: BaseMapRef;
  viewportRef: RefObject<HTMLElement | null>;
  remountKey?: string | number | boolean;
  trackingActive?: boolean;
}): ViewportPaddingMeasure {
  const [measure, setMeasure] = useState<ViewportPaddingMeasure>({
    padding: ZERO_MAP_PADDING,
    ready: false,
  });
  const syncHoleRef = useRef<() => void>(() => {});

  useEffect(() => {
    let frameId = 0;
    let pollId = 0;
    let observedMapElement: HTMLElement | null = null;
    let observedViewportElement: HTMLElement | null = null;

    const resizeObserver = new ResizeObserver(() => {
      scheduleUpdate();
    });

    const commitMeasure = (padding: MapPadding, ready: boolean) => {
      setMeasure((current) =>
        current.ready === ready && isPaddingNearEqual(current.padding, padding)
          ? current
          : { padding, ready },
      );
    };

    const measureHole = () => {
      const mapElement = connectedElement(mapRef.current?.getMap()?.getContainer() ?? null);
      const viewportElement = connectedElement(viewportRef.current);

      if (!mapElement || !viewportElement) {
        // Keep the last live inset. Only remountKey zeros ready.
        return;
      }

      commitMeasure(
        getOverlayAwarePadding(
          mapElement.getBoundingClientRect(),
          viewportElement.getBoundingClientRect(),
        ),
        true,
      );
    };

    const bindObservedElements = () => {
      observedViewportElement = syncObservedElement(
        resizeObserver,
        observedViewportElement,
        connectedElement(viewportRef.current),
      );
      observedMapElement = syncObservedElement(
        resizeObserver,
        observedMapElement,
        connectedElement(mapRef.current?.getMap()?.getContainer() ?? null),
      );
    };

    const stopPolling = () => {
      if (pollId !== 0) {
        window.clearInterval(pollId);
        pollId = 0;
      }
    };

    /** Poll while either target is missing; stop once both are observed. */
    const startPollingIfNeeded = () => {
      if (observedMapElement && observedViewportElement) {
        stopPolling();
        return;
      }
      if (pollId !== 0) {
        return;
      }
      pollId = window.setInterval(() => {
        scheduleUpdate();
      }, MAP_CONTAINER_POLL_MS);
    };

    const syncHole = () => {
      bindObservedElements();
      measureHole();
      startPollingIfNeeded();
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(syncHole);
    };

    syncHoleRef.current = syncHole;

    window.addEventListener('resize', scheduleUpdate);
    // Hole or map remounted — a stale inset must not survive.
    commitMeasure(ZERO_MAP_PADDING, false);
    scheduleUpdate();

    return () => {
      syncHoleRef.current = () => {};
      cancelAnimationFrame(frameId);
      stopPolling();
      resizeObserver.disconnect();
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [mapRef, remountKey, viewportRef]);

  useEffect(() => {
    if (!trackingActive) {
      return;
    }

    let trackingFrameId = 0;
    const tick = () => {
      syncHoleRef.current();
      trackingFrameId = window.requestAnimationFrame(tick);
    };
    trackingFrameId = window.requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(trackingFrameId);
    };
  }, [trackingActive]);

  return measure;
}
