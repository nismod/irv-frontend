import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { typeClassName } from './typeClassName';

export type SurfaceTitleLevel = 'display' | 'primary' | 'secondary';

/**
 * Region title styling.
 * Display is the page title. Primary is the drawer and opaque pane title.
 * Secondary is the section and card title.
 */
export function surfaceTitleClassName(level: SurfaceTitleLevel) {
  if (level === 'display') {
    return typeClassName({ step: 'display' });
  }

  if (level === 'primary') {
    return cn(
      'text-[length:var(--muk-surface-title-size)] font-[weight:var(--muk-surface-title-weight)] tracking-[var(--muk-surface-title-tracking)] text-foreground',
    );
  }

  return cn(
    typeClassName({ step: 'secondary', weight: 'semibold' }),
    'leading-tight tracking-[var(--muk-type-tracking-tight)]',
  );
}
