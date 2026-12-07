import { ArrowUpDown } from 'lucide-react';
import type { ReactNode } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import type {
  RankingDirection,
  RankingSortCopy,
} from '@/lib/playfair/charts/band/bar/buildRankedBarItems';

import { RankedCaptionButton } from './RankedCaptionButton';

type RankedBarSortButtonProps = {
  label: string;
  ariaLabel: string;
  /** True when the list is on the lowest pole. */
  pressed: boolean;
  onClick: () => void;
};

/**
 * Caption-line sort control for a ranked bar chart.
 * Pair with `rankingSortCopy`. Does not own direction state.
 */
export function RankedBarSortButton({
  label,
  ariaLabel,
  pressed,
  onClick,
}: RankedBarSortButtonProps) {
  return (
    <RankedCaptionButton
      label={label}
      ariaLabel={ariaLabel}
      pressed={pressed}
      onClick={onClick}
      icon={<ArrowUpDown aria-hidden className="size-3.5" />}
    />
  );
}

type RankedBarSortCaptionProps = {
  sortCopy: RankingSortCopy;
  direction: RankingDirection;
  onDirectionChange: (direction: RankingDirection) => void;
  showSort?: boolean;
  /** Caption control before sort — e.g. Size/Mix. */
  leading?: ReactNode;
};

function toggleRankingDirection(direction: RankingDirection): RankingDirection {
  return direction === 'highest' ? 'lowest' : 'highest';
}

/**
 * Optional Size/Mix then sort for a ranking chart View row.
 * Mount inside `ChartViewCaption` — place/filter context stays on the chart
 * subtitle. Owns the pole toggle; callers keep `direction` in local state.
 */
export function RankedBarSortCaption({
  sortCopy,
  direction,
  onDirectionChange,
  showSort = true,
  leading,
}: RankedBarSortCaptionProps) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1">
      {leading ? (
        <>
          {leading}
          {showSort ? (
            <TypeText step="body" emphasis="muted">
              ·
            </TypeText>
          ) : null}
        </>
      ) : null}
      {showSort ? (
        <RankedBarSortButton
          label={sortCopy.label}
          ariaLabel={sortCopy.ariaLabel}
          pressed={direction === 'lowest'}
          onClick={() => onDirectionChange(toggleRankingDirection(direction))}
        />
      ) : null}
    </span>
  );
}
