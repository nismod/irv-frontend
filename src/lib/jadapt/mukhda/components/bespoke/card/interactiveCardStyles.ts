import { cn } from '@/lib/mukhda/utils/shadcn/utils';

export function interactiveCardShellClassName({
  selected,
  disabled,
}: {
  selected?: boolean;
  disabled?: boolean;
}) {
  if (disabled) {
    return 'border-(--muk-card-border) bg-(--muk-card-surface-bg)';
  }

  if (selected) {
    return 'border-(--muk-card-selected-border) bg-(--muk-card-selected-bg)';
  }

  return 'cursor-pointer border-(--muk-card-border) bg-(--muk-card-surface-bg) hover:bg-(--muk-card-hover-bg) dark:hover:bg-muted/40';
}

export function interactiveCardLinkRootClassName(className?: string) {
  return cn(
    'flex w-full items-start gap-4 rounded-(--muk-card-radius) border p-(--muk-card-padding) text-left transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    interactiveCardShellClassName({}),
    className,
  );
}

export function interactiveCardTriggerClassName(className?: string) {
  return cn(
    'flex w-full items-start gap-4 rounded-[inherit] p-(--muk-card-padding) text-left',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
    'disabled:pointer-events-auto disabled:cursor-not-allowed',
    className,
  );
}
