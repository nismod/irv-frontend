/**
 * Magnitude vs Mix on partition ranking charts.
 * Magnitude is the map metric. Mix is a 100% stack of the same places.
 * Local chart state — not URL. Caption-line toggle, not a segmented track.
 */
export type RankingView = 'magnitude' | 'mix';

export const RANKING_VIEW_DEFAULT: RankingView = 'magnitude';

export type RankingViewCopy = {
  /** Current view, shown on the caption button. */
  label: string;
  /** Names the action taken on click — the other view. */
  ariaLabel: string;
};

/**
 * Caption copy for the Mix toggle. Label is the view now showing.
 * UI uses Size (not Magnitude) so the toggle stays near Mix’s width —
 * same noun as the Size legend for the map metric.
 */
export function rankingViewCopy(view: RankingView): RankingViewCopy {
  return view === 'mix'
    ? { label: 'Mix', ariaLabel: 'Show size' }
    : { label: 'Size', ariaLabel: 'Show mix' };
}

export function toggleRankingView(view: RankingView): RankingView {
  return view === 'magnitude' ? 'mix' : 'magnitude';
}
