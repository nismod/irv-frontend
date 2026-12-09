import { useCallback, useState } from 'react';

import {
  RANKING_VIEW_DEFAULT,
  rankingViewCopy,
  toggleRankingView,
  type RankingView,
  type RankingViewCopy,
} from '@/pages/national/shared/controls/rankingView';

export type RankingViewState = {
  /** True when Mix is allowed and the caption is on Mix. */
  showMix: boolean;
  /** Current view — Magnitude when Mix is not allowed. */
  rankingView: RankingView;
  /** Caption copy for `RankedMixCaption`. */
  mixCaption: RankingViewCopy;
  /** Flip Magnitude ↔ Mix. No-op when Mix is not allowed. */
  toggle: () => void;
};

/**
 * Local Magnitude ↔ Mix caption state for ranking charts.
 * Not URL. When Mix is not allowed, stays on Magnitude.
 */
export function useRankingViewState(mixAllowed: boolean): RankingViewState {
  const [rankingView, setRankingView] = useState<RankingView>(RANKING_VIEW_DEFAULT);
  const effectiveView = mixAllowed ? rankingView : RANKING_VIEW_DEFAULT;
  const showMix = mixAllowed && effectiveView === 'mix';
  const toggle = useCallback(() => {
    if (!mixAllowed) {
      return;
    }
    setRankingView((view) => toggleRankingView(view));
  }, [mixAllowed]);

  return {
    showMix,
    rankingView: effectiveView,
    mixCaption: rankingViewCopy(effectiveView),
    toggle,
  };
}
