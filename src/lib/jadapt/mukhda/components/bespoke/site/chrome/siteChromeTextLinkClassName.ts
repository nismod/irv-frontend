import { siteFocusRingClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteFocusRing';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

/**
 * Interactive chrome text links (footer columns, legal line, Process Overview
 * trail link, {@link SiteStepRail} step links). Brightens on hover — no
 * underline (reading / prose links own that). Pair with chrome label type for
 * muted trail/rail labels.
 */
export const siteChromeTextLinkClassName = cn(
  siteFocusRingClassName,
  'transition-colors hover:text-foreground',
);
