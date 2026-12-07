import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/** Collapsible attribution bar surface. */
export function attributionBarClassName(className?: string) {
  return cn(
    'pointer-events-auto bg-(--muk-attribution-surface-bg) p-(--muk-attribution-bar-padding)',
    className,
  );
}

/** Expand/collapse control in an attribution bar. */
export function attributionToggleClassName(className?: string) {
  return cn(
    'flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-none border-0',
    'bg-(--muk-attribution-toggle-bg) p-1.5',
    'hover:bg-(--muk-attribution-toggle-hover-bg) hover:text-foreground',
    className,
  );
}
