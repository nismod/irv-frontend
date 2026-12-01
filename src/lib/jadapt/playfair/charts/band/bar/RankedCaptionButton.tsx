import type { ReactNode } from 'react';

import { Button } from '@/lib/mukhda/components/shadcn/button';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { chartInteractiveMutedLabelHoverClassName } from '@/lib/playfair/charts/theme/chartStyleRecipes';

type RankedCaptionButtonProps = {
  label: string;
  ariaLabel: string;
  icon: ReactNode;
  /** True when the control is on its alternate pole. */
  pressed: boolean;
  onClick: () => void;
};

/**
 * Caption-line ghost toggle shared by ranked sort, Mix, and composition mark.
 * Muted body type; the icon marks that the phrase is a control.
 * Hover matches peer-select provisional cue (foreground only) — no filled
 * background. Pressed state stays muted (toggle, not selection).
 */
export function RankedCaptionButton({
  label,
  ariaLabel,
  icon,
  pressed,
  onClick,
}: RankedCaptionButtonProps) {
  return (
    <Button
      variant="ghost"
      className={cn(
        'h-auto cursor-pointer gap-1 rounded-none px-0 py-0 text-[length:var(--play-type-size-body)] font-normal text-muted-foreground hover:bg-transparent active:bg-transparent dark:hover:bg-transparent dark:active:bg-transparent aria-pressed:bg-transparent dark:aria-pressed:bg-transparent',
        chartInteractiveMutedLabelHoverClassName,
      )}
      aria-pressed={pressed}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {label}
      {icon}
    </Button>
  );
}
