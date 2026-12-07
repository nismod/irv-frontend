/**
 * Last coherent value held across pending frames for one `holdKey`.
 * Updated immutably by `resolveHeldWhilePending` — keep one bag per hook
 * instance via React state.
 */
export type HeldWhilePendingBag<T> = {
  last: T | null;
  lastKey: string | null;
};

export type HeldWhilePendingResult<T> = {
  /** Live value, or the held coherent value while pending. */
  value: T;
  /** True when returning the held frame instead of live `value`. */
  held: boolean;
};

export type ResolveHeldWhilePendingArgs<T> = {
  holdKey: string;
  /** Prefer the held frame when one exists for this key. */
  pending: boolean;
  value: T;
  /** True when `value` is safe to remember as the next hold. */
  isCoherent: (value: T) => boolean;
  bag: HeldWhilePendingBag<T>;
};

/**
 * Hold the last coherent value while a fetch is in flight for the same
 * encoding domain.
 *
 * Not TanStack-aware — callers pass `pending` / `value` / `holdKey`.
 * `holdKey` must include every dim that changes the painted encoding
 * (unit, Absolute vs Percentage, metric family, Mix segment set). Omit dims
 * that only change which rows load under the same axis (e.g. return period).
 * Otherwise Absolute counts can briefly paint under a 0–100 % domain.
 *
 * Returns the paint result plus the next bag (immutable). Callers commit
 * `nextBag` when it differs from the previous bag.
 *
 * | State                         | Result                          |
 * |-------------------------------|---------------------------------|
 * | `holdKey` changed             | Clear hold; return live         |
 * | Settled + coherent            | Capture hold; return live       |
 * | Settled + incoherent          | Clear hold; return live         |
 * | Pending + hold exists         | Return hold (`held: true`)      |
 * | Pending + no hold (cold)      | Return live (`held: false`)     |
 */
export function resolveHeldWhilePending<T>({
  holdKey,
  pending,
  value,
  isCoherent,
  bag,
}: ResolveHeldWhilePendingArgs<T>): {
  result: HeldWhilePendingResult<T>;
  nextBag: HeldWhilePendingBag<T>;
} {
  let last = bag.last;
  let lastKey = bag.lastKey;

  if (lastKey !== holdKey) {
    lastKey = holdKey;
    last = null;
  }

  if (!pending) {
    last = isCoherent(value) ? value : null;
    return {
      result: { value, held: false },
      nextBag: { last, lastKey },
    };
  }

  if (last != null) {
    return {
      result: { value: last, held: true },
      nextBag: { last, lastKey },
    };
  }

  return {
    result: { value, held: false },
    nextBag: { last, lastKey },
  };
}
