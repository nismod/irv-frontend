import { useCallback, useState } from 'react';

import {
  COMPOSITION_MARK_DEFAULT,
  compositionMarkCopy,
  toggleCompositionMark,
  type CompositionMark,
  type CompositionMarkCopy,
} from '@/pages/national/shared/controls/compositionMark';

export type CompositionMarkState = {
  /** Current mark — Share (`doughnut`) unless `initialMark` overrides. */
  compositionMark: CompositionMark;
  /** Caption copy for `CompositionMarkCaption` (Share / Compare). */
  markCaption: CompositionMarkCopy;
  /** True when Compare (bars) is showing. */
  showBars: boolean;
  /** Flip Share ↔ Compare. */
  toggle: () => void;
};

/**
 * Local Share ↔ Compare caption state for place composition charts.
 * Not URL. Default is Share (`doughnut`); pass `"bars"` for Compare-first
 * charts (e.g. binary sex split).
 */
export function useCompositionMarkState(
  initialMark: CompositionMark = COMPOSITION_MARK_DEFAULT,
): CompositionMarkState {
  const [compositionMark, setCompositionMark] = useState<CompositionMark>(initialMark);
  const toggle = useCallback(() => {
    setCompositionMark((mark) => toggleCompositionMark(mark));
  }, []);

  return {
    compositionMark,
    markCaption: compositionMarkCopy(compositionMark),
    showBars: compositionMark === 'bars',
    toggle,
  };
}
