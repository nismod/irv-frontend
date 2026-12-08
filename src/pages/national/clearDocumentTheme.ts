const THEME_CLASSES = ['light', 'dark'] as const;

/**
 * Removes mukhda / next-themes classes from `<html>` so a National visit does
 * not leave `dark` (or `light`) on the document when the user returns to MUI
 * routes that share the same document element.
 */
export function clearDocumentTheme() {
  const root = document.documentElement;
  root.classList.remove(...THEME_CLASSES);
  root.style.removeProperty('color-scheme');
}
