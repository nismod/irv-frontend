import type { ComponentPropsWithoutRef, ElementType } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';
import type { TypeClassNameOptions } from '@/lib/mukhda/utils/typography/typeScale';

type TypeTextOwnProps<T extends ElementType> = TypeClassNameOptions & {
  as?: T;
};

/** Polymorphic text wrapper for layout and bespoke recipes when an element helps. */
export function TypeText<T extends ElementType = 'span'>({
  as,
  step,
  emphasis,
  weight,
  tabular,
  underline,
  presentation,
  tone,
  className,
  ...props
}: TypeTextOwnProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof TypeTextOwnProps<T>>) {
  const Component = as ?? 'span';

  return (
    <Component
      className={cn(
        typeClassName({
          step,
          emphasis,
          weight,
          tabular,
          underline,
          presentation,
          tone,
        }),
        className,
      )}
      {...props}
    />
  );
}
