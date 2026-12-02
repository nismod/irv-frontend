// mukhda-policy: --muk-type-size-body instead of text-sm; TableHead/TableCell
// variant default|label|numeric.

import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

const tableCellVariants = cva('', {
  variants: {
    variant: {
      default: '',
      label: 'text-muted-foreground',
      numeric: 'text-end tabular-nums',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type TableCellVariantProps = {
  /** Muted first-column copy; `numeric` is tabular and end-aligned. */
  variant?: VariantProps<typeof tableCellVariants>['variant'];
};

/** Scroll-wrapped HTML table. */
function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn('w-full caption-bottom text-[length:var(--muk-type-size-body)]', className)}
        {...props}
      />
    </div>
  );
}

/** Header row group. */
function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return <thead data-slot="table-header" className={cn('[&_tr]:border-b', className)} {...props} />;
}

/** Body row group. */
function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  );
}

/** Footer row group. */
function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', className)}
      {...props}
    />
  );
}

/** Table row. */
function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted',
        className,
      )}
      {...props}
    />
  );
}

/**
 * Column header cell.
 * Mukhda: `label` is muted; `numeric` is tabular and end-aligned.
 */
function TableHead({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'th'> & TableCellVariantProps) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0',
        tableCellVariants({ variant }),
        className,
      )}
      {...props}
    />
  );
}

/**
 * Body cell.
 * Mukhda: `label` is muted; `numeric` is tabular and end-aligned.
 */
function TableCell({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'td'> & TableCellVariantProps) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0',
        tableCellVariants({ variant }),
        className,
      )}
      {...props}
    />
  );
}

/** Caption below the table. */
function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        'mt-4 text-[length:var(--muk-type-size-body)] text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
