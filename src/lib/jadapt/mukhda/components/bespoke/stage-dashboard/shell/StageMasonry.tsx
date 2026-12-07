import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import {
  computeStageMasonryLayout,
  packStageMasonryColumns,
  STAGE_MASONRY_MIN_HOST_WIDTH_PX,
  stageMasonryColumnCount,
} from '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageMasonryPack';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import '@/lib/mukhda/components/bespoke/stage-dashboard/shell/stageMasonry.css';

export type StageMasonryItem = {
  id: string;
  node: ReactNode;
  /** Optional extra class on the measure wrapper. */
  className?: string;
};

type StageMasonryProps = {
  /** Items in authored order. Packing may stack/reorder columns; never reorder within a column beyond authored order. */
  items: readonly StageMasonryItem[];
  /** Minimum column width in rem — converted with root font-size for N. */
  minColumnRem: number;
  /** Hard cap on columns (still capped by tile count and host width). */
  maxColumns: number;
  /**
   * Optional max width per column in rem. Stops single-tile and wide-host
   * rows from stretching charts; leftover host width stays empty on the right.
   */
  maxColumnRem?: number;
};

/**
 * Height-aware masonry for stage figure tiles.
 *
 * Measures host width → N = min(maxColumns, tileCount, floor(width / minColumn)).
 * Measures each tile, packs **tallest-first into the current shortest column**,
 * then orders columns LTR by min authored index (two shorts + one tall →
 * short+short | tall). Absolute left/top/width come from that pack.
 *
 * **Measure-then-show:** `hostWidthPx` starts at 0. Until the host is at least
 * {@link STAGE_MASONRY_MIN_HOST_WIDTH_PX}, the host stays `visibility: hidden`
 * and tiles get no absolute geometry — avoids a one-frame squish at width 0
 * before `useLayoutEffect` / ResizeObserver publish the real width.
 *
 * **Identity invariant:** tiles render as stable siblings under one host,
 * keyed by authored `id`, in authored order. Packing must never change React
 * parentage — reparenting under column wrappers remounts tiles and wipes local
 * state (Share|Compare, ranking expand, chart hover). Geometry updates are
 * style-only.
 *
 * Why not CSS `columns` + `column-fill: balance`: one tall tile can leave an
 * empty third track as “more balanced.” Why not `StageMosaic`: that is a
 * static span grid, not densifying stacks. No virtualization by design —
 * figure mosaics are small (a handful of panels).
 */
export function StageMasonry({ items, minColumnRem, maxColumns, maxColumnRem }: StageMasonryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLDivElement>());
  const [columnCount, setColumnCount] = useState(1);
  const [hostWidthPx, setHostWidthPx] = useState(0);
  const [gapPx, setGapPx] = useState(0);
  const [maxColumnWidthPx, setMaxColumnWidthPx] = useState<number | undefined>(undefined);
  const [heights, setHeights] = useState<ReadonlyMap<string, number>>(() => new Map());

  /** Stable when only node content changes — avoids ResizeObserver thrash. */
  const itemIdsKey = items.map((item) => item.id).join('\0');

  useLayoutEffect(() => {
    const root = rootRef.current;
    const tileCount = itemIdsKey === '' ? 0 : itemIdsKey.split('\0').length;
    if (root == null || tileCount === 0) {
      return;
    }

    const updateHostMetrics = () => {
      const widthPx = root.getBoundingClientRect().width;
      const nextGap = readCssGapPx(root);
      const rootFontSize = readRootFontSizePx();
      const minColumnPx = rootFontSize * minColumnRem;
      const nextMaxColumnWidthPx =
        maxColumnRem != null && Number.isFinite(maxColumnRem) && maxColumnRem > 0
          ? rootFontSize * maxColumnRem
          : undefined;
      const nextColumnCount = stageMasonryColumnCount({
        widthPx,
        tileCount,
        minColumnPx,
        maxColumns,
      });

      setHostWidthPx((prev) => (prev === widthPx ? prev : widthPx));
      setGapPx((prev) => (prev === nextGap ? prev : nextGap));
      setMaxColumnWidthPx((prev) => (prev === nextMaxColumnWidthPx ? prev : nextMaxColumnWidthPx));
      setColumnCount((prev) => (prev === nextColumnCount ? prev : nextColumnCount));
    };

    updateHostMetrics();
    const observer = new ResizeObserver(updateHostMetrics);
    observer.observe(root);
    return () => {
      observer.disconnect();
    };
  }, [itemIdsKey, maxColumns, maxColumnRem, minColumnRem]);

  useLayoutEffect(() => {
    const ids = itemIdsKey === '' ? [] : itemIdsKey.split('\0');
    if (ids.length === 0) {
      return;
    }

    const syncHeightsFromDom = () => {
      setHeights((prev) =>
        mergeMeasuredHeights(prev, ids, (id) => {
          const el = itemRefs.current.get(id);
          return el == null ? undefined : el.offsetHeight;
        }),
      );
    };

    // Sync read before paint so absolute stacks are not all top:0 on first frame.
    syncHeightsFromDom();

    const observer = new ResizeObserver((entries) => {
      const measured = new Map<string, number>();
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        const id = el.dataset.masonryId;
        if (id == null) {
          continue;
        }
        const heightPx = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
        if (Number.isFinite(heightPx)) {
          measured.set(id, heightPx);
        }
      }
      if (measured.size === 0) {
        return;
      }
      setHeights((prev) => mergeMeasuredHeights(prev, ids, (id) => measured.get(id)));
    });

    for (const id of ids) {
      const el = itemRefs.current.get(id);
      if (el != null) {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [itemIdsKey]);

  if (items.length === 0) {
    return null;
  }

  const hostReady = hostWidthPx >= STAGE_MASONRY_MIN_HOST_WIDTH_PX;
  const itemIds = itemIdsKey.split('\0');
  // Pure pack + geometry from measured state — no separate layout state.
  const columns = packStageMasonryColumns({
    columnCount,
    items: itemIds.map((id, authoredIndex) => ({
      id,
      authoredIndex,
      // Missing → 0; packer treats 0 as unit weight so first paint spreads.
      heightPx: heights.get(id) ?? 0,
    })),
  });
  const layout = computeStageMasonryLayout({
    columns,
    heightsById: heights,
    hostWidthPx,
    gapPx,
    maxColumnWidthPx,
  });
  const placementById = new Map(layout.placements.map((placement) => [placement.id, placement]));

  const hostStyle: CSSProperties = {
    height: layout.hostHeightPx > 0 ? layout.hostHeightPx : undefined,
  };

  return (
    <div
      ref={rootRef}
      className={cn('muk-stage-masonry', !hostReady && 'muk-stage-masonry--measuring')}
      style={hostStyle}
    >
      {/* Authored order — packing never reparents these siblings. */}
      {items.map((item) => {
        const placement = hostReady ? placementById.get(item.id) : undefined;
        const itemStyle: CSSProperties | undefined =
          placement != null
            ? {
                left: placement.leftPx,
                top: placement.topPx,
                width: placement.widthPx,
              }
            : undefined;
        return (
          <div
            key={item.id}
            ref={(el) => {
              if (el == null) {
                itemRefs.current.delete(item.id);
              } else {
                itemRefs.current.set(item.id, el);
              }
            }}
            data-masonry-id={item.id}
            className={cn('muk-stage-masonry__item', item.className)}
            style={itemStyle}
          >
            {item.node}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Merge fresh measurements into the height map. Keeps prior values when
 * `readHeight` returns undefined (partial ResizeObserver batches). Drops ids
 * that left the mosaic.
 */
function mergeMeasuredHeights(
  prev: ReadonlyMap<string, number>,
  ids: readonly string[],
  readHeight: (id: string) => number | undefined,
): ReadonlyMap<string, number> {
  const next = new Map<string, number>();
  let changed = ids.length !== prev.size;

  for (const id of ids) {
    const measured = readHeight(id);
    const heightPx = measured != null && Number.isFinite(measured) ? measured : prev.get(id);
    if (heightPx != null) {
      next.set(id, heightPx);
    }
    if (prev.get(id) !== heightPx) {
      changed = true;
    }
  }

  return changed ? next : prev;
}

/** Host `gap` computed px — single source of truth with CSS `var(--muk-size-space-sm)`. */
function readCssGapPx(el: HTMLElement): number {
  const styles = getComputedStyle(el);
  const raw = styles.rowGap || styles.columnGap || styles.gap;
  const px = Number.parseFloat(raw);
  return Number.isFinite(px) ? px : 0;
}

function readRootFontSizePx(): number {
  const raw = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return Number.isFinite(raw) && raw > 0 ? raw : 16;
}
