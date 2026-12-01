// mukhda-policy: --muk-card-border, --muk-card-radius, --muk-card-padding on Card; filled bg-card surface.

import * as React from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Static card container for in-flow content blocks.
 * Mukhda: border and radius use `--muk-card-*` tokens; spacing uses `--muk-card-padding`.
 */
function Card({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'div'> & { size?: 'default' | 'sm' }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        'group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-(--muk-card-radius) border border-(--muk-card-border) bg-card py-(--card-spacing) text-[length:var(--muk-type-size-body)] text-card-foreground [--card-spacing:var(--muk-card-padding)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-[length:var(--muk-card-radius)] *:[img:last-child]:rounded-b-[length:var(--muk-card-radius)]',
        className,
      )}
      {...props}
    />
  );
}

/** Card header row — title, description, optional action. */
function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-[length:var(--muk-card-radius)] px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)',
        className,
      )}
      {...props}
    />
  );
}

/** Card title text. */
function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        'text-[length:var(--muk-type-size-secondary)] font-[weight:var(--muk-type-weight-medium)] leading-snug group-data-[size=sm]/card:text-[length:var(--muk-type-size-label)]',
        className,
      )}
      {...props}
    />
  );
}

/** Muted helper text under the card title. */
function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('text-[length:var(--muk-type-size-body)] text-muted-foreground', className)}
      {...props}
    />
  );
}

/** Top-right action slot in the card header. */
function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
      {...props}
    />
  );
}

/** Main card body below the header. */
function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="card-content" className={cn('px-(--card-spacing)', className)} {...props} />
  );
}

/** Footer band with top border. */
function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'flex items-center rounded-b-[length:var(--muk-card-radius)] border-t bg-muted/50 p-(--card-spacing)',
        className,
      )}
      {...props}
    />
  );
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
