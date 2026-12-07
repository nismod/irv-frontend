import { expandableCardBodyDividerBleedClassName } from '@/lib/mukhda/components/bespoke/card/expandable/expandableCardLayout';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type ExpandableCardBodyDividerProps = {
  className?: string;
};

/** Full-bleed hairline between expandable card body sections. */
export function ExpandableCardBodyDivider({ className }: ExpandableCardBodyDividerProps = {}) {
  return (
    <div
      role="separator"
      aria-hidden
      className={cn(
        expandableCardBodyDividerBleedClassName,
        'border-t border-(--muk-card-border)',
        className,
      )}
    />
  );
}
