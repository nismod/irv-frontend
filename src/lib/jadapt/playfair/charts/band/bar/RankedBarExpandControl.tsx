import { Button } from '@/lib/mukhda/components/shadcn/button';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import type { RankingExpandKind } from '@/lib/playfair/charts/band/bar/rankingWindow';
import { chartInteractiveMutedLabelHoverClassName } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type RankedBarExpandControlProps = {
  expanded: boolean;
  /**
   * Collapsed label: `all` → Show all (expand paints the rest);
   * `more` → Show more (expand soft-caps below the full grain).
   */
  expandKind: RankingExpandKind;
  onExpandedChange: (expanded: boolean) => void;
};

/**
 * Centered expand control under a ranked bar chart.
 * Omit when `overLimit` is false (list fits the collapsed Top/Bottom window).
 * Does not own expand state.
 *
 * Finite-count regimes (collapsed limit / expand soft-cap from the builder):
 * - at or under the collapsed window — no control
 * - above collapsed, under soft-cap — Show all ↔ Show less (full list)
 * - at or above soft-cap — Show more ↔ Show less (paint soft-capped)
 *
 * Underline marks the control; hover matches peer-select provisional cue.
 */
export function RankedBarExpandControl({
  expanded,
  expandKind,
  onExpandedChange,
}: RankedBarExpandControlProps) {
  const label = expanded ? 'Show less' : expandKind === 'more' ? 'Show more' : 'Show all';

  return (
    <div className="flex w-full justify-center">
      <Button
        variant="ghost"
        className={cn(
          'h-auto rounded-none px-0 py-0 text-[length:var(--play-type-size-body)] font-normal text-muted-foreground underline underline-offset-4 hover:bg-transparent aria-expanded:bg-transparent aria-expanded:text-muted-foreground',
          chartInteractiveMutedLabelHoverClassName,
        )}
        aria-expanded={expanded}
        aria-label={label}
        onClick={() => onExpandedChange(!expanded)}
      >
        {label}
      </Button>
    </div>
  );
}
