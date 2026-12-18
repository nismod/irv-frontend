import { SHOW_LEGACY_MUI_CHROME } from '@/pages/site/showLegacyMuiChrome';
import { globalStyleVariables } from '@/theme';

/** CSS length for `scroll-margin-top` / sticky clearance under the live header. */
export function stickyHeaderOffsetSx(): number | string {
  return SHOW_LEGACY_MUI_CHROME ? globalStyleVariables.navbarHeight : 'var(--muk-header-height)';
}

/** Pixel clearance for layout maths that cannot use CSS variables. */
export function stickyHeaderOffsetPx(): number {
  if (SHOW_LEGACY_MUI_CHROME) {
    return globalStyleVariables.navbarHeight;
  }

  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--muk-header-height')
    .trim();
  if (raw.endsWith('rem')) {
    const rem = Number.parseFloat(raw);
    const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return rem * root;
  }
  if (raw.endsWith('px')) {
    return Number.parseFloat(raw);
  }
  return 64;
}
