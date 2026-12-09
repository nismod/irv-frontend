import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import {
  chartInteractiveLabelResetClassName,
  chartInteractiveMutedLabelHoverClassName,
  chartSelectedUnderlineClassName,
} from '@/lib/playfair/charts/theme/chartStyleRecipes';

type CompositionDoughnutCenterProps = {
  /** Whole-state name (`Total` / `All`) — always the place whole, never a part. */
  label: string;
  /** Formatted place-total figure — does not follow category selection. */
  value: string;
  /**
   * Emphasize the label as the selected whole. True only when the layer
   * selection **is** the whole — not merely when no chart part is pinned
   * (off-chart ids use Selected None with this false). Wealth never passes true.
   */
  wholeEmphasized?: boolean;
  /**
   * Clears the pin to the whole. When set and a part is pinned
   * (`wholeEmphasized` false), the label+value stack is the dismiss hit
   * target; only the label shows the provisional hover ink.
   * Omit for wealth (readout only; value still stays the place total).
   */
  onDismiss?: () => void;
  /** Accessible name when the center stack is a dismiss control. */
  dismissLabel?: string;
};

/**
 * Fixed row height for meta label + underline-offset so font-weight /
 * decoration changes cannot move the value row.
 * Meta is 0.75rem; offset-2 + ascent fit in 1.25rem.
 */
const CENTER_ROW_CLASS = 'flex h-5 shrink-0 items-center justify-center';

const CENTER_STACK_CLASS = 'flex flex-col items-center gap-0.5';

/**
 * Doughnut hole chrome for place composition charts — StatCell-scale type.
 * The figure is always the place total (published whole or sum of parts), not
 * the pinned category. Whole layers emphasize Total/All only when selection
 * is the whole; off-chart pins leave the label muted and the stack clickable
 * to jump home. Partitions without a whole-state id (wealth quintiles) pass a
 * non-clickable Total readout.
 * Selected underline matches legend / scoreboard
 * (`chartSelectedUnderlineClassName`).
 *
 * Layout: label and value each sit in a fixed-height row. When dismissable,
 * the whole stack is the hit target; hover/selected ink stays on the label
 * only (`group-hover` lights the label from the value row). Selection toggles
 * weight and underline inside the label row — those cues must not change row
 * height (that was the value jump).
 */
export function CompositionDoughnutCenter({
  label,
  value,
  wholeEmphasized = false,
  onDismiss,
  dismissLabel = 'Show total',
}: CompositionDoughnutCenterProps) {
  const dismissable = onDismiss != null;
  const clickable = dismissable && !wholeEmphasized;
  const labelNode = (
    <TypeText
      as="span"
      step="meta"
      emphasis={wholeEmphasized ? 'default' : 'muted'}
      weight={wholeEmphasized ? 'semibold' : undefined}
      className={cn(
        wholeEmphasized ? chartSelectedUnderlineClassName : undefined,
        clickable ? chartInteractiveMutedLabelHoverClassName : undefined,
      )}
    >
      {label}
    </TypeText>
  );
  const valueNode = (
    <TypeText as="span" step="meta" weight="medium" tabular>
      {value}
    </TypeText>
  );
  const rows = (
    <>
      <div className={CENTER_ROW_CLASS}>{labelNode}</div>
      <div className={CENTER_ROW_CLASS}>{valueNode}</div>
    </>
  );

  if (dismissable) {
    return (
      <button
        type="button"
        className={cn(
          chartInteractiveLabelResetClassName,
          CENTER_STACK_CLASS,
          'group',
          !clickable && 'cursor-default',
        )}
        aria-label={dismissLabel}
        onClick={clickable ? onDismiss : undefined}
        tabIndex={clickable ? undefined : -1}
        aria-disabled={clickable ? undefined : true}
      >
        {rows}
      </button>
    );
  }

  return <div className={CENTER_STACK_CLASS}>{rows}</div>;
}

/**
 * Compact center figure from a published total, else the sum of finite row
 * values. Null / empty → `pending`.
 */
export function compositionCenterTotal(
  total: number | null | undefined,
  rows: readonly { value: number | null }[],
  format: (n: number) => string,
  pending: string,
): string {
  if (total != null && Number.isFinite(total) && total >= 0) {
    return format(total);
  }
  let sum = 0;
  let sawFinite = false;
  for (const row of rows) {
    if (row.value != null && Number.isFinite(row.value) && row.value >= 0) {
      sum += row.value;
      sawFinite = true;
    }
  }
  if (!sawFinite) {
    return pending;
  }
  return format(sum);
}
