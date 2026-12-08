// mukhda-policy: cursor-pointer on DialogTrigger and DialogClose.
// mukhda-policy: square panel; edge is the card border, not the menu ring.
// mukhda-policy: comfortable padding and the body type size.
// mukhda-policy: title uses the section title size, with a normal line height.
// mukhda-policy: footer padding is the comfortable step above and below the actions.
// mukhda-policy: the gap above the hairline is that same step.
// mukhda-policy: footer keeps the panel colour. A card-border hairline
// separates it. Actions passed in use size lg.
// mukhda-policy: corner close uses the dismiss colour change, not a ghost button.
// mukhda-policy: optional footer status sits at the start of the action row.

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import * as React from 'react';

import {
  dismissButtonClassName,
  dismissButtonIconClassName,
  dismissButtonSizeClassName,
} from '@/lib/mukhda/components/bespoke/button/dismissButtonStyles';
import { Button } from '@/lib/mukhda/components/shadcn/button';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Centred modal root. Compose with DialogTrigger and DialogContent.
 * Mukhda: DialogTrigger and DialogClose add cursor-pointer.
 */
function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

/** Control that opens the dialog. Mukhda: adds cursor-pointer. */
function DialogTrigger({ className, ...props }: DialogPrimitive.Trigger.Props) {
  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      className={cn('cursor-pointer', className)}
      {...props}
    />
  );
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

/** Control that closes the dialog. Mukhda: adds cursor-pointer. */
function DialogClose({ className, ...props }: DialogPrimitive.Close.Props) {
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      className={cn('cursor-pointer', className)}
      {...props}
    />
  );
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        'fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0',
        className,
      )}
      {...props}
    />
  );
}

/**
 * Centred dialog surface. Square corners.
 * Padding is the comfortable step, and so is the gap above the footer
 * hairline. Copy inherits the body type size.
 * The corner control uses the dismiss colour change, with no hover background,
 * and sits in that same inset.
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          'fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-(--muk-size-space-md) rounded-none border border-(--muk-card-border) bg-popover p-(--muk-size-space-md) text-[length:var(--muk-type-size-body)] text-popover-foreground duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            aria-label="Close"
            render={
              <Button
                variant="plain"
                size="icon"
                className={cn(
                  dismissButtonClassName,
                  dismissButtonSizeClassName,
                  'absolute top-(--muk-size-space-md) right-(--muk-size-space-md) rounded-none',
                )}
              />
            }
          >
            <X className={dismissButtonIconClassName} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

/**
 * Top section of a dialog for title and description.
 * End padding clears the corner control.
 */
function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        'flex flex-col gap-2 pe-[calc(var(--muk-dismiss-button-size)+var(--muk-size-space-sm))]',
        className,
      )}
      {...props}
    />
  );
}

/**
 * Action band. Same colour as the panel, with the card-border hairline
 * across the full width.
 * Pass `size="lg"` on each action. Padding above and below them is the
 * comfortable step. Below `sm` those buttons fill the width.
 * From `sm` they sit in a row at the end.
 * `status` is an optional note at the start of that row. Omit it when idle,
 * so the row does not keep a hole. The caller owns the accessible name.
 * The slot does not set a live region.
 */
function DialogFooter({
  className,
  showCloseButton = false,
  status,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  showCloseButton?: boolean;
  /**
   * Optional note at the start of the action row.
   * Omit it when idle. The caller supplies the accessible name.
   */
  status?: React.ReactNode;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        '-mx-(--muk-size-space-md) -mb-(--muk-size-space-md) flex flex-col gap-(--muk-size-space-base) border-t border-(--muk-card-border) px-(--muk-size-space-md) py-(--muk-size-space-md) sm:flex-row sm:items-center',
        className,
      )}
      {...props}
    >
      {status ? (
        <div data-slot="dialog-footer-status" className="sm:me-auto">
          {status}
        </div>
      ) : null}
      {/* Primary stays on top below sm. Status stays outside this stack. */}
      <div
        data-slot="dialog-footer-actions"
        className="flex w-full flex-col-reverse gap-(--muk-size-space-base) sm:ms-auto sm:w-auto sm:flex-row sm:justify-end **:data-[slot=button]:w-full sm:**:data-[slot=button]:w-auto"
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close render={<Button variant="outline" size="lg" />}>
            Close
          </DialogPrimitive.Close>
        )}
      </div>
    </div>
  );
}

/**
 * Dialog heading. Same size as a section title.
 * The line height stays open, so the title does not collapse onto the label.
 */
function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        'font-heading text-[length:var(--muk-surface-title-size)] leading-normal font-[weight:var(--muk-surface-title-weight)] tracking-[var(--muk-surface-title-tracking)]',
        className,
      )}
      {...props}
    />
  );
}

/** Supporting text beneath a DialogTitle. */
function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        'text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
