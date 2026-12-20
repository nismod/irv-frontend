import { X } from 'lucide-react';

import { Button } from '@/lib/mukhda/components/shadcn/button';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import {
  dismissButtonClassName,
  dismissButtonIconClassName,
  dismissButtonSizeClassName,
} from './dismissButtonStyles';

type DismissButtonProps = {
  onClick: () => void;
  /** Accessible name for the icon button. */
  ariaLabel?: string;
};

/**
 * Compact icon-only dismiss control; requires an accessible name via ariaLabel.
 * Beside text, parent row must use items-center — the icon has no text baseline.
 */
export function DismissButton({ onClick, ariaLabel = 'Remove' }: DismissButtonProps) {
  return (
    <Button
      type="button"
      variant="plain"
      size="icon"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(dismissButtonClassName, dismissButtonSizeClassName, 'rounded-none')}
    >
      <X className={dismissButtonIconClassName} />
    </Button>
  );
}
