import { useHeldWhilePending } from '@/lib/pawehe/loading/useHeldWhilePending';

export type HeldRankingPaint<T> = {
  /**
   * Live paint, or last coherent paint while fetching the same holdKey.
   * Hold the full ranked frame (items + truncated / paintLimit / overLimit),
   * not just the bar rows — otherwise View copy flashes Top N → Highest.
   */
  value: T;
  /**
   * True while fetching (cold or held). Decoupled from row count so a held
   * frame still shows the section spinner.
   */
  busy: boolean;
  /** True when `value` is the held frame, not the live query result. */
  held: boolean;
};

/**
 * Hold last coherent ranking paint across same-domain key changes.
 *
 * Built on pawehe {@link useHeldWhilePending}. Callers pass a `holdKey` from
 * {@link rankingMagnitudeHoldKey} / {@link rankingMixHoldKey} (or equivalent)
 * so Absolute/% and unit changes clear the hold — RP-only changes keep it.
 *
 * Prefer holding the full `buildRankedBarItems` / stacked result so sort
 * caption and expand chrome stay coherent with the bars. When baseline /
 * `xDomain` also key off the fill scale, include that scale in the held
 * value so axis chrome cannot drift from held bars (e.g. BCR center baseline).
 * Pair array-only holds with {@link rankingChartItems} for cold stubs.
 *
 * Composite `value` objects (`{ ranked, scale }`, …) must be referentially
 * stable across re-renders when content is unchanged — wrap in `useMemo`.
 * IRV’s immutable hold bag updates during render; a fresh object each pass
 * never settles.
 */
export function useHeldRankingPaint<T>({
  holdKey,
  isFetching,
  isError,
  value,
  isCoherent,
}: {
  holdKey: string;
  isFetching: boolean;
  isError: boolean;
  value: T;
  isCoherent: (value: T) => boolean;
}): HeldRankingPaint<T> {
  const pending = !isError && isFetching;
  const held = useHeldWhilePending({
    holdKey,
    pending,
    value,
    isCoherent,
  });

  if (isError) {
    return { value, busy: false, held: false };
  }

  return {
    value: held.value,
    busy: pending,
    held: held.held,
  };
}
