// mukhda-policy: --muk-field-label-fg on FieldLabel.
// mukhda-policy: vertical label-to-control gap is 4px (gap-1), not upstream gap-2.
// mukhda-policy: FieldError optional `icon` uses iconWithTextStyles (em gap,
// 1em glyph, center align).

import { cva, type VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';
import { useMemo } from 'react';

import {
  iconWithTextGlyphClassName,
  iconWithTextRowClassName,
} from '@/lib/mukhda/components/bespoke/icon/iconWithTextStyles';
import { Label } from '@/lib/mukhda/components/shadcn/label';
import { Separator } from '@/lib/mukhda/components/shadcn/separator';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

function FieldSet({ className, ...props }: React.ComponentProps<'fieldset'>) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        'flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-2 data-[invalid=true]:text-destructive',
        className,
      )}
      {...props}
    />
  );
}

function FieldLegend({
  className,
  variant = 'legend',
  ...props
}: React.ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        'font-[weight:var(--muk-field-label-weight)] text-(--muk-field-label-fg) data-[variant=label]:mb-0 data-[variant=label]:text-[length:var(--muk-field-label-size)] data-[variant=legend]:mb-1.5 data-[variant=legend]:text-[length:var(--muk-field-legend-size)] data-[variant=legend]:font-[weight:var(--muk-field-legend-weight)]',
        className,
      )}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        'group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4',
        className,
      )}
      {...props}
    />
  );
}

const fieldVariants = cva('group/field flex w-full data-[invalid=true]:text-destructive', {
  variants: {
    orientation: {
      vertical: 'flex-col gap-1 *:w-full [&>.sr-only]:w-auto',
      horizontal:
        'flex-row items-center gap-2 has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
      responsive:
        'flex-col gap-1 *:w-full @md/field-group:flex-row @md/field-group:gap-2 @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

/** Label and control group. Mukhda: vertical label-to-control gap is 4px. */
function Field({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        'group/field-content flex flex-1 flex-col gap-(--muk-size-space-xs) leading-snug',
        className,
      )}
      {...props}
    />
  );
}

/** Field label text. Mukhda: uses `--muk-field-label-fg`. */
function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        'group/field-label peer/field-label flex w-fit gap-2 text-[length:var(--muk-field-label-size)] leading-snug font-[weight:var(--muk-field-label-weight)] text-(--muk-field-label-fg) group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10',
        'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col',
        className,
      )}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        'flex w-fit items-center gap-2 text-[length:var(--muk-field-label-size)] font-[weight:var(--muk-field-label-weight)] group-data-[disabled=true]/field:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        'text-left text-[length:var(--muk-field-description-size)] leading-normal font-normal text-(--muk-field-description-fg) group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5',
        '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
        className,
      )}
      {...props}
    />
  );
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  children?: React.ReactNode;
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        'relative -my-2 h-5 text-[length:var(--muk-type-size-meta)] group-data-[variant=outline]/field-group:-mb-2',
        className,
      )}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

function FieldError({
  className,
  children,
  errors,
  icon: Icon,
  ...props
}: React.ComponentProps<'div'> & {
  errors?: Array<{ message?: string } | undefined>;
  /** Optional Lucide icon beside the message (em-scaled, centre-aligned). */
  icon?: LucideIcon;
}) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [...new Map(errors.map((error) => [error?.message, error])).values()];

    if (uniqueErrors?.length === 1) {
      return uniqueErrors[0]?.message;
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map((error, index) => error?.message && <li key={index}>{error.message}</li>)}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn(
        'text-[length:var(--muk-type-size-body)] font-normal text-destructive',
        Icon ? iconWithTextRowClassName('center') : null,
        className,
      )}
      {...props}
    >
      {Icon ? (
        <>
          <Icon className={iconWithTextGlyphClassName} aria-hidden />
          <span className="min-w-0">{content}</span>
        </>
      ) : (
        content
      )}
    </div>
  );
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
};
