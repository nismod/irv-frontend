import { useChartFeatureInteraction } from '@/lib/pawehe/session/useChartFeatureInteraction';
import { useChartHighlight } from '@/lib/playfair/charts/shared/interaction/useChartHighlight';

import { NATIONAL_GEOGRAPHY_LAYER_ID } from '@/pages/national/boundaries/useNationalGeography';
import { NATIONAL_SCOPE } from '@/pages/national/catalogue/nationalDrawers';
import { useNationalFigureMode } from '@/pages/national/shared/profile/nationalFigureScope';
import {
  NATIONAL_OVERVIEW_RANKING_LIMIT,
  NATIONAL_RANKING_EXPAND_LIMIT,
  NATIONAL_RANKING_LIMIT,
} from '@/pages/national/shared/ranking/nationalRankingLimit';

/**
 * How ranking bars talk to place selection.
 * `map` — pin + highlight the geography session (Map Detail).
 * `local` — hover-only; Overview must not move the map it replaced.
 */
export type RankingPlaceInteraction = 'map' | 'local';

export type RankingInteractionOptions = {
  /** Paint window. Defaults: Overview 10, Detail 25. */
  limit?: number;
  /** Show all / more. Defaults false on Overview, true on Detail. */
  expandable?: boolean;
  /** Defaults `local` on Overview, `map` on Detail. */
  placeInteraction?: RankingPlaceInteraction;
};

export type RankingInteraction = {
  limit: number;
  expandable: boolean;
  placeInteraction: RankingPlaceInteraction;
  expandLimit: number;
  highlightedId: string | null;
  selectedId: string | null;
  onHighlightChange: ((id: string | null) => void) | undefined;
  onItemSelect: ((id: string) => void) | undefined;
  clearSelection: (() => void) | undefined;
};

/**
 * Ranking window + place interaction for national charts.
 * Reads `NationalFigureScope`: country Overview → Top 10, local hover;
 * stage Detail → 25 / expand, map pin. Explicit options override defaults.
 * Always mounts both interaction hooks so React hook order stays stable.
 */
export function useRankingInteraction(options: RankingInteractionOptions = {}): RankingInteraction {
  const figureMode = useNationalFigureMode();
  const isOverview = figureMode === 'country';
  const placeInteraction = options.placeInteraction ?? (isOverview ? 'local' : 'map');
  const limit =
    options.limit ?? (isOverview ? NATIONAL_OVERVIEW_RANKING_LIMIT : NATIONAL_RANKING_LIMIT);
  const expandable = options.expandable ?? !isOverview;

  const map = useChartFeatureInteraction(NATIONAL_SCOPE, NATIONAL_GEOGRAPHY_LAYER_ID);
  const local = useChartHighlight();

  if (placeInteraction === 'local') {
    return {
      limit,
      expandable,
      placeInteraction,
      expandLimit: NATIONAL_RANKING_EXPAND_LIMIT,
      highlightedId: local.highlightedId ?? null,
      selectedId: null,
      onHighlightChange: local.onHighlightChange,
      onItemSelect: undefined,
      clearSelection: undefined,
    };
  }

  return {
    limit,
    expandable,
    placeInteraction,
    expandLimit: NATIONAL_RANKING_EXPAND_LIMIT,
    highlightedId: map.highlightedId ?? null,
    selectedId: map.selectedId ?? null,
    onHighlightChange: map.onHighlightChange,
    onItemSelect: map.onItemSelect,
    clearSelection: map.clearSelection,
  };
}
