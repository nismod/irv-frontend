import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/** Square header control (theme toggle, mobile menu) — no ghost hover fill. */
export const siteHeaderIconButtonClassName = cn(
  'inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-none border border-transparent bg-transparent p-0 text-muted-foreground transition-colors hover:bg-transparent hover:text-foreground',
  siteFocusRingClassName,
);
