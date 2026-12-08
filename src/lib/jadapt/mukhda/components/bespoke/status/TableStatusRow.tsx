import type { ReactNode } from 'react';

import { TableCell, TableRow } from '@/lib/mukhda/components/shadcn/table';

type TableStatusRowProps = {
  /** Number of header columns, so the note spans the full width. */
  columns: number;
  /** A `StatusNote` or `LoadingNote`. */
  children: ReactNode;
};

/**
 * One full-width body row holding a status note under the real headers.
 * Put it inside `TableBody` in place of the data rows while they load, when
 * there are none, or when the load fails. The row does not tint on hover,
 * because it is not a record. The cell wraps, so a longer label does not
 * widen the table.
 */
export function TableStatusRow({ columns, children }: TableStatusRowProps) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={columns} className="whitespace-normal">
        <div className="flex justify-center py-(--muk-size-space-sm)">{children}</div>
      </TableCell>
    </TableRow>
  );
}
