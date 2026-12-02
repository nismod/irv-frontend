import type { ButtonHTMLAttributes, ComponentProps } from 'react';

import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { surfaceTitleClassName } from '@/lib/mukhda/utils/typography/surfaceTitleClassName';

import {
  interactiveCardShellClassName,
  interactiveCardTriggerClassName,
} from './interactiveCardStyles';

/** Non-button card shell for compound interactive patterns. */
export function InteractiveCardShell({
  children,
  selected = false,
  disabled,
  className,
  ...props
}: ComponentProps<'div'> & {
  selected?: boolean;
  disabled?: boolean;
}) {
  return (
    <div
      data-disabled={disabled || undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        // Snap selected chrome — a color transition ghosts when exclusive cards swap.
        'relative w-full overflow-hidden rounded-(--muk-card-radius) border transition-none',
        disabled && 'opacity-50',
        interactiveCardShellClassName({ selected, disabled }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Full-width trigger button inside InteractiveCardShell. */
export function InteractiveCardTrigger({
  children,
  disabled,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        interactiveCardTriggerClassName(),
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/** Fixed-size leading slot for icons or thumbnails. */
export function InteractiveCardMedia({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'relative mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Primary content column inside an interactive card. */
export function InteractiveCardContent({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn('min-w-0 flex-1', className)} {...props}>
      {children}
    </div>
  );
}

/** Title row with optional trailing actions. */
export function InteractiveCardHeader({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn('flex items-start justify-between gap-3', className)} {...props}>
      {children}
    </div>
  );
}

/** Card title typography slot. Grows so long titles wrap beside trailing status. */
export function InteractiveCardTitle({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn(surfaceTitleClassName('secondary'), 'min-w-0 flex-1', className)} {...props}>
      {children}
    </div>
  );
}

/** Supporting description below the title. */
export function InteractiveCardDescription({
  children,
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <TypeText
      as="div"
      step="body"
      emphasis="muted"
      className={cn('mt-2 leading-5', className)}
      {...props}
    >
      {children}
    </TypeText>
  );
}

/** Footer meta row for chips, tags, or compact secondary content. */
export function InteractiveCardMeta({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn('mt-3 flex flex-wrap items-center gap-1.5', className)} {...props}>
      {children}
    </div>
  );
}

export type InteractiveCardCompound = {
  Shell: typeof InteractiveCardShell;
  Trigger: typeof InteractiveCardTrigger;
  Media: typeof InteractiveCardMedia;
  Content: typeof InteractiveCardContent;
  Header: typeof InteractiveCardHeader;
  Title: typeof InteractiveCardTitle;
  Description: typeof InteractiveCardDescription;
  Meta: typeof InteractiveCardMeta;
};

/** Compound namespace for interactive card layout slots. */
export const InteractiveCard = {
  Shell: InteractiveCardShell,
  Trigger: InteractiveCardTrigger,
  Media: InteractiveCardMedia,
  Content: InteractiveCardContent,
  Header: InteractiveCardHeader,
  Title: InteractiveCardTitle,
  Description: InteractiveCardDescription,
  Meta: InteractiveCardMeta,
} satisfies InteractiveCardCompound;
