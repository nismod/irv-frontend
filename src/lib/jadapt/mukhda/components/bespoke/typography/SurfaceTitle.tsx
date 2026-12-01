import type { ComponentPropsWithoutRef, ElementType } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import {
  surfaceTitleClassName,
  type SurfaceTitleLevel,
} from '@/lib/mukhda/utils/typography/surfaceTitleClassName';

type SurfaceTitleProps<T extends ElementType = 'h2'> = {
  level: SurfaceTitleLevel;
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, 'as'>;

/** Region title. `display` is the page title; `primary` is a drawer or pane; `secondary` is a section or card. */
export function SurfaceTitle<T extends ElementType = 'h2'>({
  level,
  as,
  className,
  ...props
}: SurfaceTitleProps<T>) {
  const Component = as ?? (level === 'display' ? 'h1' : level === 'primary' ? 'h2' : 'h3');

  return <Component className={cn(surfaceTitleClassName(level), className)} {...props} />;
}
