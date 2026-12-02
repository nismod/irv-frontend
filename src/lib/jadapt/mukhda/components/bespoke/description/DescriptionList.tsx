import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export type DescriptionListRow = {
  label: string;
  value: string;
};

type DescriptionListProps = {
  rows: readonly DescriptionListRow[];
};

/**
 * Label and value rows for a definition list.
 * Use in a pane body or any stacked readout — not a field control and not a scroller.
 * Values wrap in place (`min-w-0` + overflow-wrap) so a long URL does not
 * shift the label column.
 */
export function DescriptionList({ rows }: DescriptionListProps) {
  if (rows.length === 0) {
    return null;
  }

  return (
    <dl className="flex flex-col gap-(--muk-size-space-sm)">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-(--muk-size-space-sm)"
        >
          <TypeText as="dt" step="body" emphasis="muted" className="min-w-0">
            {row.label}
          </TypeText>
          <dd
            className={cn(
              typeClassName({
                step: 'body',
                weight: 'medium',
              }),
              'min-w-0 break-words [overflow-wrap:anywhere]',
            )}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
