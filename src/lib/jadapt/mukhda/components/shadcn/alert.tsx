// mukhda-policy: variants warning + plain; role overridable (default alert).
// mukhda-policy: cn import from mukhda utils (CLI may emit bare "cn").
// mukhda-policy: destructive/warning colour icon+border only (readable copy;
// diverge from stock text tint on title/description).
// mukhda-policy: svg text colour is per-variant (not base text-current) so
// status icons keep destructive/warning.
// mukhda-policy: plain mark "triangle" uses items-baseline + translate-y-[0.1em].
// plain mark "circle" centres the icon.
// mukhda-policy: plain uses em gap (0.35em) + default unset SVG size-[1em]
// (iconWithText recipe); boxed callouts keep gap-x-2 / size-4.
// callouts keep stock top-align + translate-y-0.5.

import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

const alertVariants = cva(
  // Mukhda: no base `*:[svg]:text-current` — icon colour is per-variant so
  // destructive/warning are not overridden by `text-current` in the cascade.
  "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground *:[svg]:translate-y-0.5 *:[svg]:text-current',
        // Mukhda: chrome only — stock paints title/body text-destructive.
        destructive:
          'border-destructive/40 bg-card text-card-foreground *:[svg]:translate-y-0.5 *:[svg]:text-destructive',
        // Mukhda: soft callout; needs host `--warning` / `--color-warning`.
        warning:
          'border-warning/40 bg-card text-card-foreground *:[svg]:translate-y-0.5 *:[svg]:text-warning',
        // Mukhda: composition only — no border/fill/tint; host owns type via
        // className. Body stays foreground (not muted); links tint themselves.
        // Alignment lives on `mark`, so a circle is not nudged like a triangle.
        // Em gap + 1em glyph match iconWithTextStyles (attention row recipe).
        plain:
          "rounded-none border-0 bg-transparent p-0 text-foreground shadow-none has-[>svg]:gap-x-[0.35em] *:data-[slot=alert-description]:text-foreground *:[svg]:row-span-1 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-[1em]",
      },
      /**
       * Optical alignment of the caller's icon on `plain` only.
       * Other variants ignore it. The caller still chooses the Lucide icon.
       */
      mark: {
        triangle: '',
        circle: '',
      },
    },
    compoundVariants: [
      {
        variant: 'plain',
        mark: 'triangle',
        // Triangle bottom sits on the first-line baseline.
        class: 'items-baseline *:[svg]:translate-y-[0.1em]',
      },
      {
        variant: 'plain',
        mark: 'circle',
        class: 'items-center',
      },
    ],
    defaultVariants: {
      variant: 'default',
      mark: 'triangle',
    },
  },
);

/**
 * Inline attention callout (icon + title + description).
 * Mukhda: adds `warning` and `plain` variants; `role` defaults to `alert` but
 * is overridable (e.g. `note` for soft guidance). Semantic colour on
 * `destructive` / `warning` is icon + border only; title/description stay
 * card/muted foreground unless the host overrides via `className`. `plain`
 * keeps description at foreground. `mark` is only the optical alignment on
 * `plain`: `triangle` (default) baseline-nudges the icon by `0.1em`; `circle`
 * centres it. The caller still passes the Lucide icon. Other variants ignore
 * `mark`. Callouts keep stock top-align and `translate-y-0.5`.
 */
function Alert({
  className,
  variant,
  mark = 'triangle',
  role = 'alert',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role={role}
      className={cn(alertVariants({ variant, mark }), className)}
      {...props}
    />
  );
}

/** Alert heading slot (not a document heading). */
function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

/** Supporting body under the title (or alone for description-only alerts). */
function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4',
        className,
      )}
      {...props}
    />
  );
}

/** Optional action control anchored to the top-right of the alert. */
function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="alert-action" className={cn('absolute top-2 right-2', className)} {...props} />
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants };
