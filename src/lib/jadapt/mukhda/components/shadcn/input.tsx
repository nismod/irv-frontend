// mukhda-policy: field-surface border, background, and hover tokens on Input.

import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/** Text input control. Mukhda: field-surface border, background, and hover tokens. */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'h-8 w-full min-w-0 rounded-lg border border-(--muk-field-border) bg-(--muk-field-surface-bg) px-2.5 py-1 text-[length:var(--muk-type-size-body)] transition-colors outline-none hover:bg-(--muk-field-surface-hover-bg) file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-[length:var(--muk-type-size-label)] file:font-[weight:var(--muk-type-weight-medium)] file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-(--muk-field-surface-bg) dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
