import { navigationMenuTriggerStyle } from '@/lib/mukhda/components/shadcn/navigation-menu';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export const siteDesktopNavMenuClassName = 'max-w-none flex-none';
export const siteDesktopNavMenuContentClassName =
  'min-w-[12rem] rounded-none p-1 shadow-none ring-0';

/**
 * Active leaf on the **site mobile sheet** (green bar + text remaps).
 * White-wash `--muk-navbar-active-bg` only reads on that surface — do not use
 * for portaled desktop dropdown leaves on `bg-popover`.
 */
export const siteNavChildActiveClassName = 'bg-(--muk-navbar-active-bg) text-primary';

/**
 * Desktop dropdown leaf on the portaled popover panel (not the green bar).
 * Hover/focus and current-page fills use the shared menu-item tokens. Base UI
 * `active` → `data-active` marks the current page (pass `active={childActive}`).
 * Selected stays on the active fill under hover and focus.
 */
export const siteDesktopNavMenuLinkClassName =
  'rounded-none hover:bg-(--muk-menu-item-hover-bg) focus:bg-(--muk-menu-item-hover-bg) data-active:bg-(--muk-menu-item-active-bg) data-active:text-primary data-active:hover:bg-(--muk-menu-item-active-bg) data-active:focus:bg-(--muk-menu-item-active-bg)';

export const mobileNavSheetContentClassName =
  'gap-0 overflow-hidden rounded-none p-0 shadow-none w-[20rem] max-w-[85vw] border-border bg-(--muk-shell-navbar-bg) sm:max-w-[20rem] [&_[data-slot=sheet-close]]:rounded-none [&_[data-slot=sheet-close]]:text-muted-foreground [&_[data-slot=sheet-close]]:hover:text-foreground';

export const mobileNavAccordionClassName = 'w-full gap-0';
export const mobileNavAccordionItemClassName = 'border-b border-border';
export const mobileNavAccordionTriggerClassName = `items-center rounded-none border-0 px-4 py-3 hover:no-underline focus-visible:ring-0 focus-visible:ring-offset-0 **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:self-center **:data-[slot=accordion-trigger-icon]:text-muted-foreground ${typeClassName({ step: 'label', presentation: 'comfortable' })}`;
export const mobileNavAccordionContentClassName =
  'pt-0 pb-3 [&_a]:no-underline [&_a:hover]:no-underline';

export function siteDesktopNavTriggerStyle(className?: string) {
  return cn(
    navigationMenuTriggerStyle(),
    'rounded-none bg-transparent hover:bg-transparent focus:bg-transparent data-popup-open:bg-transparent data-popup-open:hover:bg-transparent data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent tracking-[-1px]',
    className,
  );
}

/**
 * Top-level desktop trigger/link: flat header — color only when selected.
 * Do not pass Base UI `active` here; shadcn defaults add `data-active` fill
 * that would fight the transparent trigger chrome.
 */
export function getDesktopNavLinkClassName(isActive: boolean) {
  return cn(
    siteDesktopNavTriggerStyle(),
    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
  );
}

/** Child indent by depth (1 = direct child of a top-level entry). */
const mobileNavChildIndent = ['pl-8', 'pl-12', 'pl-16'] as const;

/**
 * Mobile sheet links. `top` matches desktop top-level (text only); `child`
 * matches desktop dropdown leaves (fill + primary when selected) and indents
 * by `depth` for nested `mobileChildren`.
 */

export function getMobileNavLinkClassName(isActive: boolean, variant: 'top' | 'child', depth = 1) {
  const indent = mobileNavChildIndent[Math.min(depth, mobileNavChildIndent.length) - 1];
  const layout =
    variant === 'top'
      ? `flex w-full items-center gap-3 px-4 py-3 ${typeClassName({ step: 'label', presentation: 'comfortable' })}`
      : `block py-1.5 pr-4 ${indent} ${typeClassName({ step: 'body' })}`;

  let selected: string;
  if (!isActive) {
    selected = 'text-muted-foreground hover:text-foreground';
  } else if (variant === 'child') {
    selected = siteNavChildActiveClassName;
  } else {
    selected = 'text-primary';
  }

  return cn(
    'rounded-none no-underline transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    layout,
    selected,
  );
}
