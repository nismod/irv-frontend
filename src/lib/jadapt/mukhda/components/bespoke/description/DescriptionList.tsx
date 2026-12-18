import type { ReactNode } from 'react';

import { LabelWithInfo } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export type DescriptionListRow = {
  label: string;
  value: string;
  /** Optional info tip beside the label. */
  info?: ReactNode;
};

type DescriptionListProps =
  | {
      rows: readonly DescriptionListRow[];
      labels?: never;
      status?: never;
    }
  | {
      /** The labels the loaded rows will have. */
      labels: readonly string[];
      /** A `LoadingNote` or `StatusNote`, shown once where the values start. */
      status: ReactNode;
      rows?: never;
    };

/** Label column width, shared by the row grid and the status overlay. */
const ROOT_CLASS = 'relative [--description-label:8rem]';

const ROW_CLASS =
  'grid grid-cols-[minmax(0,var(--description-label))_minmax(0,1fr)] gap-x-(--muk-size-space-sm)';

/**
 * Label and value rows for a definition list.
 * Use in a pane body or any stacked readout — not a field control and not a scroller.
 * Values wrap in place (`min-w-0` + overflow-wrap) so a long URL does not
 * shift the label column. Rows may pass optional `info` for an inline tip
 * beside the label (`LabelWithInfo`, centre align on muted `dt` type).
 *
 * Pass `labels` and `status` while the values are not known. The labels
 * stay, each value cell is blank, and the status is shown once where the
 * values start, centred down the rows. Start alignment keeps it next to the
 * labels however wide the list is. The rows keep their height, so the pane
 * does not jump when the values arrive.
 */
export function DescriptionList(props: DescriptionListProps) {
  const pending = props.rows === undefined;
  const rows: readonly DescriptionListRow[] = pending
    ? props.labels.map((label) => ({ label, value: '' }))
    : props.rows;

  if (rows.length === 0) {
    return null;
  }

  return (
    <div className={ROOT_CLASS}>
      <dl className="flex flex-col gap-(--muk-size-space-sm)">
        {rows.map((row) => (
          <div key={row.label} className={ROW_CLASS}>
            <TypeText as="dt" step="body" emphasis="muted" className="min-w-0">
              <LabelWithInfo
                label={row.label}
                info={row.info}
                infoLayout="inline"
                infoIconAlign="center"
              />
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
      {pending ? (
        <div className="absolute inset-y-0 right-0 left-[calc(var(--description-label)+var(--muk-size-space-sm))] flex items-center justify-start">
          {props.status}
        </div>
      ) : null}
    </div>
  );
}
