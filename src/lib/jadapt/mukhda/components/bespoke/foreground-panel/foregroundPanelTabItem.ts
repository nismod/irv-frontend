import type { ReactNode } from 'react';

import type { CountBadgeVariant } from '@/lib/mukhda/components/bespoke/badge/CountBadge';

export type TabItem<T extends string> = {
  value: T;
  label: ReactNode;
  disabled?: boolean;
  /** Optional count badge rendered inline when greater than zero. */
  badgeCount?: number;
  /** Per-tab badge treatment — caller sets from context. */
  badgeVariant?: CountBadgeVariant;
};
