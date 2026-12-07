import { Badge } from '@/lib/mukhda/components/shadcn/badge';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import {
  countBadgeBaseClassName,
  countBadgeSizeClassName,
  countBadgeVariantClassName,
  type CountBadgeSize,
  type CountBadgeVariant,
} from './countBadgeStyles';

export type { CountBadgeSize, CountBadgeVariant };

const DEFAULT_COUNT_BADGE_CAP = 99;

/** Formats a count for badge display, capping as `{cap}+` when above the limit. */
export function formatCountBadgeValue(
  value: number,
  cap: number | false = DEFAULT_COUNT_BADGE_CAP,
): string {
  if (cap !== false && value > cap) {
    return `${cap}+`;
  }

  return String(value);
}

type CountBadgeProps = {
  value: number;
  size?: CountBadgeSize;
  variant?: CountBadgeVariant;
  /** Max count before showing `{cap}+`; `false` shows the exact value. */
  cap?: number | false;
};

/**
 * Compact numeric pill for navigation surfaces (rail corners, tab labels).
 * Values above `cap` (default 99) render as `99+`.
 */
export function CountBadge({
  value,
  size = 'tab',
  variant = 'default',
  cap = DEFAULT_COUNT_BADGE_CAP,
}: CountBadgeProps) {
  const label = formatCountBadgeValue(value, cap);

  return (
    <Badge
      variant="outline"
      className={cn(
        countBadgeBaseClassName,
        countBadgeVariantClassName(variant),
        countBadgeSizeClassName(size, label),
      )}
    >
      {label}
    </Badge>
  );
}
