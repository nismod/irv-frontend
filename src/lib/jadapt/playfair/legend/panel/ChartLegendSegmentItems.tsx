import { DismissButton } from '@/lib/mukhda/components/bespoke/button/DismissButton';
import { chartInteractiveLabelResetClassName } from '@/lib/playfair/charts/theme/chartStyleRecipes';
import { ChartLegendItem } from '@/lib/playfair/legend/panel/ChartLegendItem';
import { ChartLegendColorSquareSwatch } from '@/lib/playfair/legend/panel/chartLegendSwatches';

export type ChartLegendSegment = {
  id: string;
  label: string;
  color: string;
};

type ChartLegendSegmentItemsProps = {
  segments: readonly ChartLegendSegment[];
  /** Selected segment — semibold + underline on that row. */
  selectedId?: string | null;
  /**
   * When set, each row is a control that selects that segment id.
   * Needed so zero-angle / off-plot parts stay reachable.
   */
  onItemSelect?: (id: string) => void;
  /**
   * When set with `onItemSelect`, pointer enter/leave and focus/blur update
   * the same controlled highlight the plot uses (`highlightedId`). Does not
   * open tooltips — those stay on the graphic.
   */
  onHighlightChange?: (id: string | null) => void;
  /**
   * Clears the pin to the layer whole (`total` / `all`). Omit when the
   * partition has no whole-state id (e.g. wealth quintiles) — no X.
   */
  onDismiss?: () => void;
  /** Accessible name for the dismiss control. */
  dismissLabel?: string;
};

/**
 * Sole categorical color-key list for figure panels (stacked, doughnut, Mix).
 * Row line-box lives on `ChartLegendItem`; wrap gap lives on `ChartLegend`
 * (mounted only by `ChartFigure`).
 * Optional select is a height-neutral button around the same item (shared
 * reset recipe) so selectable and read-only paths cannot diverge on wrap.
 * Optional dismiss sits beside the emphasized row only when a whole exists.
 * Optional `onHighlightChange` mirrors plot hover so the matching mark can
 * stroke while the pointer is on a row.
 */
export function ChartLegendSegmentItems({
  segments,
  selectedId = null,
  onItemSelect,
  onHighlightChange,
  onDismiss,
  dismissLabel = 'Clear selection',
}: ChartLegendSegmentItemsProps) {
  const selectable = onItemSelect != null;

  return (
    <>
      {segments.map((segment) => {
        const emphasized = selectedId === segment.id;
        const item = (
          <ChartLegendItem
            swatch={<ChartLegendColorSquareSwatch color={segment.color} />}
            label={segment.label}
            emphasized={emphasized}
            interactive={selectable}
          />
        );

        // Outer span only hosts optional dismiss beside the key.
        const row =
          onItemSelect == null ? (
            <span key={segment.id} className="inline-flex items-center gap-1">
              {item}
              {emphasized && onDismiss ? (
                <DismissButton onClick={onDismiss} ariaLabel={dismissLabel} />
              ) : null}
            </span>
          ) : (
            <span key={segment.id} className="inline-flex items-center gap-1">
              <button
                type="button"
                className={chartInteractiveLabelResetClassName}
                onClick={() => onItemSelect(segment.id)}
                onPointerEnter={() => onHighlightChange?.(segment.id)}
                onPointerLeave={() => onHighlightChange?.(null)}
                onFocus={() => onHighlightChange?.(segment.id)}
                onBlur={() => onHighlightChange?.(null)}
              >
                {item}
              </button>
              {emphasized && onDismiss ? (
                <DismissButton onClick={onDismiss} ariaLabel={dismissLabel} />
              ) : null}
            </span>
          );

        return row;
      })}
    </>
  );
}
