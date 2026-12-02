import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import { transparentSurfaceClassName } from '../transparentSurfaceStyles';

/** Interactive callout card surface in a SlotFrame anchor. */
export function detailCalloutPanelClassName(className?: string) {
  return cn(transparentSurfaceClassName(), 'pointer-events-auto', className);
}

/** Tinted header band for detail callout cards. */
export function detailCalloutHeaderBandClassName(className?: string) {
  return cn('bg-(--muk-stage-overlay-header-bg) p-(--muk-stage-callout-padding)', className);
}
