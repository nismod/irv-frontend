/**
 * Part-to-whole vs side-by-side marks on place composition charts.
 * `doughnut` is the Share default (part-to-whole). `bars` is Compare
 * (Absolute / Percentage). Local chart state — not URL. Caption-line
 * toggle, not a segmented track.
 */
export type CompositionMark = 'doughnut' | 'bars';

export const COMPOSITION_MARK_DEFAULT: CompositionMark = 'doughnut';

export type CompositionMarkCopy = {
  /** Current view, shown on the caption button. */
  label: string;
  /** Names the action taken on click — the other view. */
  ariaLabel: string;
};

/**
 * Caption copy for the composition mark toggle. Label is the view now showing.
 * UI uses Share / Compare (purpose), not Doughnut / Bars (geometry) — same
 * idea as Size vs Mix on ranking charts.
 */
export function compositionMarkCopy(mark: CompositionMark): CompositionMarkCopy {
  return mark === 'bars'
    ? { label: 'Compare', ariaLabel: 'Show share' }
    : { label: 'Share', ariaLabel: 'Show compare' };
}

export function toggleCompositionMark(mark: CompositionMark): CompositionMark {
  return mark === 'doughnut' ? 'bars' : 'doughnut';
}
