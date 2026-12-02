import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/** Background and foreground text for transparent slot surfaces (no pointer-events override). */
export function transparentSurfaceClassName(className?: string) {
  return cn('bg-(--muk-stage-overlay-panel-bg) text-foreground', className);
}
