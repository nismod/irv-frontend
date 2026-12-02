import type { CSSProperties } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

export type TabbedForegroundPanelTabLayout = 'stretch' | 'compact-start' | 'compact-end';

export function isCompactTabLayout(tabLayout: TabbedForegroundPanelTabLayout): boolean {
  return tabLayout === 'compact-start' || tabLayout === 'compact-end';
}

export const foregroundPanelInsetClassName = 'bg-(--muk-foreground-panel-inset-bg)';

/** Tab row uses the track token; inset body below. */
export const tabbedForegroundPanelShellClassName =
  'flex flex-col bg-(--muk-foreground-panel-track-bg)';

export const foregroundPanelInsetStyle: CSSProperties = {
  padding: 'var(--muk-foreground-panel-inset-padding)',
};

const foregroundPanelTabsListBaseClassName =
  'flex h-9 w-full shrink-0 gap-0 rounded-none bg-transparent p-0 shadow-none';

export function getForegroundPanelTabsListClassName(
  tabLayout: TabbedForegroundPanelTabLayout,
): string {
  if (tabLayout === 'compact-start') {
    return cn(foregroundPanelTabsListBaseClassName, 'justify-start overflow-x-auto');
  }

  if (tabLayout === 'compact-end') {
    return cn(foregroundPanelTabsListBaseClassName, 'justify-end overflow-x-auto');
  }

  return cn(foregroundPanelTabsListBaseClassName, 'overflow-hidden');
}

const foregroundPanelTabsTriggerSharedClassName = cn(
  'h-9 appearance-none rounded-none border-0 px-(--muk-tab-trigger-padding) py-0',
  typeClassName({ step: 'label' }),
  'text-center leading-none whitespace-nowrap shadow-none transition-colors',
  'cursor-pointer bg-(--muk-foreground-panel-track-bg) text-muted-foreground',
  'hover:bg-(--muk-foreground-panel-track-bg) hover:text-primary',
  'disabled:pointer-events-auto disabled:cursor-not-allowed disabled:hover:bg-(--muk-foreground-panel-track-bg) disabled:hover:text-muted-foreground',
  'aria-disabled:pointer-events-auto aria-disabled:cursor-not-allowed aria-disabled:hover:bg-(--muk-foreground-panel-track-bg) aria-disabled:hover:text-muted-foreground',
  'group-data-[variant=line]/tabs-list:data-active:bg-(--muk-foreground-panel-inset-bg) data-active:text-primary',
  'dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-(--muk-foreground-panel-inset-bg)',
  'after:hidden focus-visible:ring-0 focus-visible:outline-none',
  'disabled:bg-(--muk-foreground-panel-track-bg) disabled:text-muted-foreground disabled:opacity-40',
  'aria-disabled:bg-(--muk-foreground-panel-track-bg) aria-disabled:text-muted-foreground aria-disabled:opacity-40',
);

function foregroundPanelTabsTriggerWidthClassName(
  tabLayout: TabbedForegroundPanelTabLayout,
): string {
  return isCompactTabLayout(tabLayout) ? 'min-w-0 shrink-0 flex-none' : 'flex-1';
}

export function getForegroundPanelTabsTriggerClassName(
  tabLayout: TabbedForegroundPanelTabLayout,
): string {
  return cn(
    foregroundPanelTabsTriggerSharedClassName,
    foregroundPanelTabsTriggerWidthClassName(tabLayout),
  );
}

export const foregroundPanelTabLabelClassName = 'inline-flex items-center justify-center gap-1.5';
