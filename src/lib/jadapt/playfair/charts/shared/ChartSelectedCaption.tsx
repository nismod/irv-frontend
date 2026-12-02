import { DismissButton } from '@/lib/mukhda/components/bespoke/button/DismissButton';
import { ChartCaptionKey } from '@/lib/playfair/charts/shared/ChartCaptionKey';

type ChartSelectedCaptionProps = {
  /** Pin label. Omit / empty → shows `emptyLabel`. */
  valueLabel?: string;
  /** Optional muted suffix after the value — e.g. ` (#3)`. */
  valueSuffix?: string;
  /**
   * Idle copy when there is no pin. Default `None` for true no-home pins
   * (e.g. place rankings). Metric-home charts pass the sidebar home name
   * (`Average Annual Exposure`, `Total`, `Facility Count`, …).
   */
  emptyLabel?: string;
  /**
   * Clears the pin to the chart home (place clear, category whole, or curve
   * home). Omit when the pin is not dismissable.
   */
  onDismiss?: () => void;
  /** Accessible name for the dismiss control. */
  dismissLabel?: string;
};

/**
 * Selection pin as a View-family caption under the subtitle.
 * Value type matches View controls (muted body) — the plot carries pin
 * emphasis, not this line. Mount via ChartSection `selected`. Always mount on
 * a selectable chart so the idle label holds the line; dismiss appears only
 * when pinned and `onDismiss` is set. Dismiss sits inline after the value so
 * it wraps with the last line of text, not alone on the next row.
 */
export function ChartSelectedCaption({
  valueLabel,
  valueSuffix,
  emptyLabel = 'None',
  onDismiss,
  dismissLabel = 'Clear selection',
}: ChartSelectedCaptionProps) {
  const selected = valueLabel != null && valueLabel !== '';

  return (
    <span className="inline-flex flex-wrap items-center gap-x-1">
      <ChartCaptionKey>Selected:</ChartCaptionKey>
      <span className="min-w-0 text-[length:var(--play-type-size-body)] font-normal text-muted-foreground">
        {selected ? valueLabel : emptyLabel}
        {selected ? (valueSuffix ?? null) : null}
        {selected && onDismiss ? (
          <span className="ml-1 inline-flex align-middle">
            <DismissButton onClick={onDismiss} ariaLabel={dismissLabel} />
          </span>
        ) : null}
      </span>
    </span>
  );
}
