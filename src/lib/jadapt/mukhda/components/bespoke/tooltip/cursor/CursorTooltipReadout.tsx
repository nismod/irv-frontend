import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

import { CursorTooltipSwatch, type CursorTooltipSwatchGeometry } from './CursorTooltipSwatch';

export type CursorTooltipReadoutRow = {
  /** Optional row label. Omit when `value` is already self-describing. */
  label?: string;
  /** Already formatted — units and rounding stay with the caller. */
  value: string;
};

export type CursorTooltipReadoutProps = {
  /** Secondary label above the value stack. Omit when the card title is enough. */
  title?: string;
  /** Mark beside the first value. Omit for a label-only stack. */
  swatch?: { color: string; geometry?: CursorTooltipSwatchGeometry };
  /** First value — sits beside the mark. */
  value: string;
  /**
   * Muted inline after `value` — already wrapped (e.g. ` (5.34K km²)`).
   * Prefer this for Size dual counterparts so the viz figure stays medium.
   */
  valueSuffix?: string;
  /**
   * Muted line under the primary value (e.g. dual-encoding second line).
   * Prefer `valueSuffix` for same-line parentheses.
   */
  caption?: string;
  /** Extra facts under the first value. Same readout — no hairline. */
  rows?: readonly CursorTooltipReadoutRow[];
};

/**
 * One readout in a cursor tooltip: optional title, optional mark, value,
 * optional muted inline suffix, optional muted caption, and optional extra
 * rows. Does not resolve data or format numbers.
 */
export function CursorTooltipReadout({
  title,
  swatch,
  value,
  valueSuffix,
  caption,
  rows,
}: CursorTooltipReadoutProps) {
  return (
    <div className="flex flex-col gap-0.5">
      {title ? (
        <TypeText step="body" emphasis="muted" className="min-w-0 break-words">
          {title}
        </TypeText>
      ) : null}
      <div className="flex items-center gap-1.5">
        {swatch ? <CursorTooltipSwatch color={swatch.color} geometry={swatch.geometry} /> : null}
        <span className="min-w-0 break-words">
          <ReadoutValue>{value}</ReadoutValue>
          {valueSuffix ? (
            <TypeText as="span" step="body" emphasis="muted" tabular>
              {valueSuffix}
            </TypeText>
          ) : null}
        </span>
      </div>
      {caption ? (
        <TypeText step="meta" emphasis="muted" className="min-w-0 break-words">
          {caption}
        </TypeText>
      ) : null}
      {rows?.map((row, index) => (
        <div key={row.label ?? index} className="flex flex-col gap-0.5">
          {row.label ? (
            <TypeText step="body" emphasis="muted">
              {row.label}
            </TypeText>
          ) : null}
          <ReadoutValue>{row.value}</ReadoutValue>
        </div>
      ))}
    </div>
  );
}

function ReadoutValue({ children }: { children: string }) {
  // `whitespace-pre-line` honors intentional soft breaks in the figure;
  // plain single-line values are unchanged.
  return (
    <TypeText as="span" step="body" weight="medium" className="break-words whitespace-pre-line">
      {children}
    </TypeText>
  );
}
