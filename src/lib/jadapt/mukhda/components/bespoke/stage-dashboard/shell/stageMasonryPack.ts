/**
 * Pure StageMasonry packing + absolute geometry.
 *
 * Column assignment (`packStageMasonryColumns`) is separate from pixel
 * placement (`computeStageMasonryLayout`) so the React host can keep tiles as
 * stable authored-order siblings and only move them via left/top/width —
 * never by reparenting under column wrappers (that remounts and wipes local
 * tile state such as Share|Compare).
 *
 * No DOM. Callers measure tile heights / host width / gap and pass them in.
 */

/**
 * Host widths below this are treated as unmeasured.
 * Matches chart viewport min width so absolute `width: 0` geometry is never
 * published on the first React commit before `useLayoutEffect` measures.
 */
export const STAGE_MASONRY_MIN_HOST_WIDTH_PX = 10;

export type StageMasonryColumnCountArgs = {
  /** Measured host width in CSS pixels. */
  widthPx: number;
  /** Item count — caps columns so empty tracks never open. */
  tileCount: number;
  /** Minimum column width in px (typically rem × root font-size). */
  minColumnPx: number;
  /** Hard cap on columns. */
  maxColumns: number;
};

/**
 * How many equal masonry columns to open.
 *
 * `min(maxColumns, tileCount, floor(width / minColumn))`:
 * - never more columns than items (cardinality)
 * - never more than width allows at the min column size
 */
export function stageMasonryColumnCount({
  widthPx,
  tileCount,
  minColumnPx,
  maxColumns,
}: StageMasonryColumnCountArgs): number {
  if (
    tileCount < 1 ||
    !Number.isFinite(widthPx) ||
    widthPx <= 0 ||
    !Number.isFinite(minColumnPx) ||
    minColumnPx <= 0 ||
    !Number.isFinite(maxColumns) ||
    maxColumns < 1
  ) {
    return 1;
  }

  const byWidth = Math.floor(widthPx / minColumnPx);
  return Math.max(1, Math.min(maxColumns, tileCount, byWidth));
}

export type StageMasonryPackItem = {
  id: string;
  /** Measured block size; use 0 when unknown (first paint). */
  heightPx: number;
  /** Authored order index (0-based). */
  authoredIndex: number;
};

export type PackStageMasonryColumnsArgs = {
  items: readonly StageMasonryPackItem[];
  columnCount: number;
};

/**
 * Height-aware column packs for StageMasonry.
 *
 * 1. Place tallest-first into the current shortest column (two shorts + one
 *    tall → shorts share, tall alone — not role-special-cased).
 * 2. Within each column, restore authored order.
 * 3. Order columns LTR by min authored index so earlier content stays left
 *    (e.g. composition stack | tall ranking).
 */
export function packStageMasonryColumns({
  items,
  columnCount,
}: PackStageMasonryColumnsArgs): string[][] {
  if (items.length === 0) {
    return [];
  }

  const count = Math.max(1, Math.min(columnCount, items.length, Number.MAX_SAFE_INTEGER));

  const byHeight = [...items].sort((a, b) => {
    if (b.heightPx !== a.heightPx) {
      return b.heightPx - a.heightPx;
    }
    return a.authoredIndex - b.authoredIndex;
  });

  const columns: StageMasonryPackItem[][] = Array.from({ length: count }, () => []);
  const heightSums = Array.from({ length: count }, () => 0);

  for (const item of byHeight) {
    let target = 0;
    for (let c = 1; c < count; c++) {
      if (heightSums[c] < heightSums[target]) {
        target = c;
      }
    }
    columns[target].push(item);
    // Unknown / zero heights still increment so first paint distributes like
    // equal-height tiles (round-robin-ish) instead of stacking into column 0.
    heightSums[target] += Math.max(1, item.heightPx);
  }

  for (const column of columns) {
    column.sort((a, b) => a.authoredIndex - b.authoredIndex);
  }

  const nonEmpty = columns.filter((column) => column.length > 0);
  nonEmpty.sort((a, b) => {
    const minA = Math.min(...a.map((item) => item.authoredIndex));
    const minB = Math.min(...b.map((item) => item.authoredIndex));
    return minA - minB;
  });

  return nonEmpty.map((column) => column.map((item) => item.id));
}

/**
 * True when two pack results assign the same ids to the same columns in order.
 */
export function stageMasonryPacksEqual(
  a: readonly (readonly string[])[],
  b: readonly (readonly string[])[],
): boolean {
  if (a.length !== b.length) {
    return false;
  }
  for (let c = 0; c < a.length; c++) {
    if (a[c].length !== b[c].length) {
      return false;
    }
    for (let i = 0; i < a[c].length; i++) {
      if (a[c][i] !== b[c][i]) {
        return false;
      }
    }
  }
  return true;
}

/** Absolute box for one tile inside the masonry host. */
export type StageMasonryPlacement = {
  id: string;
  leftPx: number;
  topPx: number;
  widthPx: number;
};

/** Host height plus per-tile boxes from a packed column assignment. */
export type StageMasonryLayout = {
  placements: readonly StageMasonryPlacement[];
  /** Tallest column stack (tile heights + inter-tile gaps). */
  hostHeightPx: number;
  /** Equal track width after gap subtraction and optional max cap. */
  columnWidthPx: number;
};

export type ComputeStageMasonryLayoutArgs = {
  /** Packed column id lists from `packStageMasonryColumns`. */
  columns: readonly (readonly string[])[];
  /** Measured block sizes keyed by tile id; missing → 0. */
  heightsById: ReadonlyMap<string, number>;
  /**
   * Measured masonry host width in CSS pixels.
   * Values below {@link STAGE_MASONRY_MIN_HOST_WIDTH_PX} yield an empty layout
   * (unmeasured / first-commit sentinel).
   */
  hostWidthPx: number;
  /** Inter-column and inter-tile gap in CSS pixels (host computed `gap`). */
  gapPx: number;
  /**
   * Optional cap on each column’s width. Leftover host width stays empty on
   * the trailing edge (same behavior as the old flex `max-width` path).
   */
  maxColumnWidthPx?: number;
};

/**
 * Pixel geometry for a packed assignment.
 *
 * Equal column tracks: `(hostWidth - gaps) / N`, then optional max-width cap.
 * Within each column, tiles stack top-down with `gapPx` between them. Output
 * placements are flat (not nested by column) so the React host can key tiles
 * by authored id under a single parent.
 *
 * Unmeasured hosts (width below {@link STAGE_MASONRY_MIN_HOST_WIDTH_PX})
 * return an empty layout so callers never paint absolute `width: 0` tiles.
 */
export function computeStageMasonryLayout({
  columns,
  heightsById,
  hostWidthPx,
  gapPx,
  maxColumnWidthPx,
}: ComputeStageMasonryLayoutArgs): StageMasonryLayout {
  const columnCount = columns.length;
  if (
    columnCount < 1 ||
    !Number.isFinite(hostWidthPx) ||
    hostWidthPx < STAGE_MASONRY_MIN_HOST_WIDTH_PX ||
    !Number.isFinite(gapPx) ||
    gapPx < 0
  ) {
    return { placements: [], hostHeightPx: 0, columnWidthPx: 0 };
  }

  const gapTotal = gapPx * Math.max(0, columnCount - 1);
  const equalWidth = Math.max(0, (hostWidthPx - gapTotal) / columnCount);
  const capped =
    maxColumnWidthPx != null && Number.isFinite(maxColumnWidthPx) && maxColumnWidthPx > 0
      ? Math.min(equalWidth, maxColumnWidthPx)
      : equalWidth;
  const columnWidthPx = Math.max(0, capped);

  const placements: StageMasonryPlacement[] = [];
  let hostHeightPx = 0;

  for (let c = 0; c < columnCount; c++) {
    const leftPx = c * (columnWidthPx + gapPx);
    let topPx = 0;
    const ids = columns[c];
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const heightPx = heightsById.get(id) ?? 0;
      placements.push({
        id,
        leftPx,
        topPx,
        widthPx: columnWidthPx,
      });
      topPx += Math.max(0, Number.isFinite(heightPx) ? heightPx : 0);
      if (i < ids.length - 1) {
        topPx += gapPx;
      }
    }
    hostHeightPx = Math.max(hostHeightPx, topPx);
  }

  return { placements, hostHeightPx, columnWidthPx };
}

/**
 * True when two layouts place the same ids at the same boxes and host height.
 */
export function stageMasonryLayoutsEqual(a: StageMasonryLayout, b: StageMasonryLayout): boolean {
  if (a.hostHeightPx !== b.hostHeightPx) {
    return false;
  }
  if (a.columnWidthPx !== b.columnWidthPx) {
    return false;
  }
  if (a.placements.length !== b.placements.length) {
    return false;
  }
  for (let i = 0; i < a.placements.length; i++) {
    const pa = a.placements[i];
    const pb = b.placements[i];
    if (
      pa.id !== pb.id ||
      pa.leftPx !== pb.leftPx ||
      pa.topPx !== pb.topPx ||
      pa.widthPx !== pb.widthPx
    ) {
      return false;
    }
  }
  return true;
}
