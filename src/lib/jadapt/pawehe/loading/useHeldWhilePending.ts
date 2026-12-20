import { useState } from 'react';

import {
  resolveHeldWhilePending,
  type HeldWhilePendingBag,
  type HeldWhilePendingResult,
} from '@/lib/pawehe/loading/heldWhilePending';

export type UseHeldWhilePendingArgs<T> = {
  /**
   * Encoding-domain identity. Changing it clears the hold so the previous
   * domain’s value is never painted under a new unit / scale / segment set.
   */
  holdKey: string;
  /**
   * Prefer the held coherent value when one exists (in-flight fetch, or
   * transient error that should keep the last good frame).
   */
  pending: boolean;
  /**
   * Live value. Must keep a stable identity across re-renders when content
   * is unchanged — otherwise render-time bag updates never converge.
   */
  value: T;
  /** True when `value` may be captured as the next hold. */
  isCoherent: (value: T) => boolean;
};

/**
 * React wrapper around {@link resolveHeldWhilePending}.
 * Bag updates during render when the resolved bag changes (React “adjust
 * state when props change”). Callers must pass a referentially stable
 * `value` when content is unchanged so the bag can settle.
 */
export function useHeldWhilePending<T>({
  holdKey,
  pending,
  value,
  isCoherent,
}: UseHeldWhilePendingArgs<T>): HeldWhilePendingResult<T> {
  const [bag, setBag] = useState<HeldWhilePendingBag<T>>(() => ({
    last: null,
    lastKey: null,
  }));

  const { result, nextBag } = resolveHeldWhilePending({
    holdKey,
    pending,
    value,
    isCoherent,
    bag,
  });

  if (nextBag.lastKey !== bag.lastKey || !Object.is(nextBag.last, bag.last)) {
    setBag(nextBag);
  }

  return result;
}
