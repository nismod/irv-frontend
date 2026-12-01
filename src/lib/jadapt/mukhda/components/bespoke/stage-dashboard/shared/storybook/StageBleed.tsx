import { cn } from '@/lib/mukhda/utils/shadcn/utils';

const STAGE_BLEED_STYLE = {
  background: `repeating-linear-gradient(
    -45deg,
    var(--muted) 0,
    var(--muted) 12px,
    var(--background) 12px,
    var(--background) 24px
  )`,
} as const;

const SCROLL_PANEL_BLEED_STYLE = {
  background: `repeating-linear-gradient(
    0deg,
    var(--muted) 0,
    var(--muted) 8px,
    var(--background) 8px,
    var(--background) 16px
  )`,
} as const;

/** Striped stand-in stage for Storybook — shows full-bleed bleed under overlay chrome. */
export function StageBleed({ className }: { className?: string }) {
  return <div aria-hidden className={cn('h-full w-full', className)} style={STAGE_BLEED_STYLE} />;
}

/** Horizontal stripe filler for scroll-panel slot stories — distinct from stage bleed. */
export function ScrollPanelBleed({ className }: { className?: string }) {
  return <div aria-hidden className={cn('w-full', className)} style={SCROLL_PANEL_BLEED_STYLE} />;
}
