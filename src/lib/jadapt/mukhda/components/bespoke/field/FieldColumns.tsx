import type { ReactNode } from 'react';

type FieldColumnsProps = {
  children: ReactNode;
};

/**
 * Two equal columns for paired field recipes.
 * A sibling field below the row stays full width.
 */
export function FieldColumns({ children }: FieldColumnsProps) {
  // minmax(0) so long labels shrink instead of overflowing the pair
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-(--muk-field-columns-gap)">
      {children}
    </div>
  );
}
