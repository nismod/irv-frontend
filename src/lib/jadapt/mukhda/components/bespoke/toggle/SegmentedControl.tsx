import type { KeyboardEvent, ReactNode } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

function segmentedControlTrackClassName(className?: string) {
  return cn(
    'inline-flex w-full items-center gap-1 rounded-lg border border-(--muk-field-border) bg-(--muk-field-surface-hover-bg) p-0 dark:bg-background',
    className,
  );
}

function segmentedOptionClassName(isActive: boolean, isDisabled: boolean) {
  if (isDisabled) {
    if (isActive) {
      return 'cursor-not-allowed text-muted-foreground';
    }

    return 'cursor-not-allowed bg-transparent text-muted-foreground opacity-50';
  }

  if (isActive) {
    return 'cursor-pointer text-foreground';
  }

  return 'cursor-pointer bg-transparent text-muted-foreground hover:text-foreground';
}

/** `sm` small, `md` medium, `lg` large. */
export type SegmentedControlSize = 'sm' | 'md' | 'lg';

export type SegmentedControlOption<T extends string> = {
  id: T;
  label: ReactNode;
  disabled?: boolean;
};

type SegmentedControlProps<T extends string> = {
  options: SegmentedControlOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** Accessible name for the control group. */
  ariaLabel: string;
  ariaLabelledBy?: string;
  invalid?: boolean;
  id?: string;
  size?: SegmentedControlSize;
  className?: string;
};

function segmentedItemSizeClassName(size: SegmentedControlSize) {
  if (size === 'sm') {
    return cn('px-2.5 py-1', typeClassName({ step: 'data' }));
  }

  if (size === 'lg') {
    return cn('px-4 py-2', typeClassName({ step: 'label' }));
  }

  return cn('px-3 py-1.5', typeClassName({ step: 'micro' }));
}

/**
 * Mutually exclusive segmented choice — pill-in-track layout with keyboard
 * navigation.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  ariaLabel,
  ariaLabelledBy,
  invalid,
  id,
  size = 'md',
  className,
}: SegmentedControlProps<T>) {
  const enabledOptions = options.filter((option) => !option.disabled);
  const itemSizeClassName = segmentedItemSizeClassName(size);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentId: T) => {
    if (enabledOptions.length === 0) {
      return;
    }

    const currentIndex = enabledOptions.findIndex((option) => option.id === currentId);
    const lastIndex = enabledOptions.length - 1;

    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = currentIndex >= 0 ? (currentIndex + 1) % enabledOptions.length : 0;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex =
        currentIndex >= 0
          ? (currentIndex - 1 + enabledOptions.length) % enabledOptions.length
          : lastIndex;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    onValueChange(enabledOptions[nextIndex].id);
  };

  return (
    <div
      id={id}
      role="radiogroup"
      aria-label={ariaLabelledBy ? undefined : ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-invalid={invalid || undefined}
      className={segmentedControlTrackClassName(className)}
    >
      {options.map((option) => {
        const isActive = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onValueChange(option.id)}
            onKeyDown={(event) => handleKeyDown(event, option.id)}
            disabled={option.disabled}
            role="radio"
            aria-checked={isActive}
            tabIndex={
              option.disabled
                ? -1
                : isActive ||
                    (!options.some((candidate) => candidate.id === value) &&
                      enabledOptions[0]?.id === option.id)
                  ? 0
                  : -1
            }
            className={cn(
              'min-w-0 flex-1 rounded-md border border-transparent text-center leading-tight whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-auto',
              itemSizeClassName,
              segmentedOptionClassName(isActive, Boolean(option.disabled)),
              isActive
                ? option.disabled
                  ? 'bg-background opacity-60 dark:bg-(--muk-field-surface-hover-bg)'
                  : 'bg-background dark:bg-(--muk-field-surface-hover-bg)'
                : undefined,
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
